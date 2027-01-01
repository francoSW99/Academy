# Recalcula con NumPy los números de la muestra y del plan. Si uno no coincide, sale con error y la página no se arma.
#   python3 datos/comprobar.py      (necesita NumPy y Node con las dependencias de esta carpeta; unos 10 segundos)
#
# Revisa tres cosas:
#   1. Lo que calcula la página (src/nucleo, vía pruebas/matematica.mjs) contra NumPy, que llega por otro camino:
#      entrena con los 20.640 distritos en vez de usar las fórmulas cerradas.
#   2. Los números escritos a mano en los textos. Cada frase se rellena con el valor de NumPy y tiene que estar igual en el código.
#      Un decimal o un número con punto de miles que nadie declaró también es un error.
#   3. Los archivos de datos: las salidas guardadas del laboratorio, el experimento A/B, la red y la cobertura del temario.
import base64, json, math, re, subprocess, sys
from pathlib import Path
from statistics import NormalDist

import numpy as np

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
sys.path.insert(0, str(AQUI))
sys.dont_write_bytecode = True
lee = lambda nombre: json.loads((AQUI / nombre).read_text())
fallas, hechas = [], 0


def igual(que, pagina, aqui, tolera=1e-9):
    """Compara un número o una lista; la tolerancia es relativa."""
    global hechas
    a, b = np.atleast_1d(np.asarray(pagina, float)), np.atleast_1d(np.asarray(aqui, float))
    hechas += a.size
    if a.shape != b.shape or not np.all(np.abs(a - b) <= tolera * np.maximum(1, np.abs(b))):
        fallas.append(f"{que}: la página dice {a.tolist()[:4]} y NumPy {b.tolist()[:4]}")


def cumple(que, condicion):
    global hechas
    hechas += 1
    if not condicion:
        fallas.append(que)


def num(v, d=0):
    """Como lo escribe la página: coma decimal y punto de miles."""
    return f"{v:,.{d}f}".replace(",", "_").replace(".", ",").replace("_", ".")


# ── 1. La matemática de la lección ─────────────────────────────────────────────────────────────────────────
p = json.loads(subprocess.run(["node", str(RAIZ / "pruebas/matematica.mjs")], check=True, capture_output=True, text=True).stdout)
d = lee("california.json")
v = np.frombuffer(base64.b64decode(d["b64"]), np.uint8).reshape(-1, 5).astype(np.int64) @ (256 ** np.arange(4, -1, -1))
x, y = (v // 524288) / 10000, (v % 524288) / 1000
n = len(x)
J = lambda X, t: float(np.mean((X @ t - y) ** 2))
grad = lambda X, t: 2 * X.T @ (X @ t - y) / n

w_opt, b_opt = np.polyfit(x, y, 1)
ecm = float(np.mean((y - w_opt * x - b_opt) ** 2))
xc = x - x.mean()
Xc = np.column_stack([np.ones(n), xc])
H = 2 * Xc.T @ Xc / n
lam = H[1, 1]
igual("resumen", [p["n"], p["mx"], p["my"], p["vx"], p["w"], p["ecm"], p["lambda"]], [n, x.mean(), y.mean(), x.var(), w_opt, ecm, lam])

camino = [5.0]
for _ in range(10):
    camino.append(camino[-1] - 0.05 * grad(Xc, np.array([y.mean(), camino[-1]]))[1])
igual("camino con η = 0,05", p["camino"], camino)

valles = []
for X, parte in [(np.column_stack([np.ones(n), x]), [100 - 5 * x.mean(), 5]), (Xc, [100, 5]), (np.column_stack([np.ones(n), xc / x.std()]), [100, 5 * x.std()])]:
    lam_min, lam_max = np.linalg.eigvalsh(2 * X.T @ X / n)
    mejor, t, eta = np.linalg.lstsq(X, y, rcond=None)[0], np.array(parte, float), 2 / (lam_min + lam_max)
    e0, sobra0, pasos = t - mejor, J(X, t) - J(X, mejor), 0
    while np.linalg.norm(t - mejor) > 0.01 * np.linalg.norm(e0):  # el descenso de verdad, con todos los distritos
        t, pasos = t - eta * grad(X, t), pasos + 1
    valles.append(dict(mu=lam_min, L=lam_max, kappa=lam_max / lam_min, eta=eta, rho=(lam_max - lam_min) / (lam_max + lam_min), pasos=pasos))
    q = p["valles"][len(valles) - 1]
    igual(f"valle {len(valles)}", [q["mu"], q["L"], q["kappa"], q["etaMejor"], q["tasa"], *q["e0"], q["sobra0"]], [lam_min, lam_max, lam_max / lam_min, eta, valles[-1]["rho"], *e0, sobra0], 1e-7)
    igual(f"pasos en el valle {len(valles)}", [q["medido"], q["teoria"]], [pasos, pasos], 0)

# El SGD: la dispersión S = E[e eᵀ] avanza con una matriz de 4 × 4; su radio espectral dice si crece.
r = y - y.mean() - w_opt * xc
C = 4 * (Xc * (r**2)[:, None]).T @ Xc / n
hh = 4 * np.einsum("ni,nj,nk,nl->ikjl", Xc, Xc, Xc, Xc).reshape(4, 4) / n
I2 = np.eye(2)
avanza = lambda eta, B: np.eye(4) - eta * (np.kron(H, I2) + np.kron(I2, H)) + eta**2 * (hh / B + (1 - 1 / B) * np.kron(H, H))


def limite(B):
    a, b = 0.0, 0.5
    for _ in range(45):
        m = (a + b) / 2
        a, b = (a, m) if np.abs(np.linalg.eigvals(avanza(m, B))).max() >= 1 else (m, b)
    return a


limites = {B: limite(B) for B in (1, 10, 100, 1000)}
igual("límites del SGD", p["limites"], list(limites.values()), 1e-8)
piso = lambda eta, B: 0.5 * float(np.sum(H.ravel() * np.linalg.solve(np.eye(4) - avanza(eta, B), eta**2 / B * C.ravel())))
azar = np.random.default_rng(2027)
for caso in p["sgd"]:
    eta, B = caso["eta"], caso["B"]
    m = np.array([100 - y.mean(), 5 - w_opt])
    S, teoria = np.outer(m, m), []
    for _ in range(201):
        teoria.append(0.5 * np.trace(H @ S))
        cuadrado = np.einsum("ni,ij,nj->n", Xc, S, Xc) - 2 * r * (Xc @ m) + r**2  # E[(φᵀe − r)²], distrito por distrito
        G = 4 * (Xc * cuadrado[:, None]).T @ Xc / n
        S = S - eta * (H @ S + S @ H) + eta**2 * (G / B + (1 - 1 / B) * H @ S @ H)
        m = m - eta * H @ m
    igual(f"SGD con η = {eta} y lotes de {B}", caso["teoria"], [teoria[k] for k in caso["pasos"]])
    igual(f"piso con η = {eta} y lotes de {B}", caso["piso"], piso(eta, B), 1e-6)
    # Las 300 corridas de la figura salen de otro generador: deben caer donde caen las de NumPy, no dar lo mismo.
    e = np.tile([100 - y.mean(), 5 - w_opt], (3000, 1))
    for k in range(1, 201):
        i = azar.integers(n, size=(len(e), B))
        error = e[:, :1] + e[:, 1:] * xc[i] - r[i]
        e = e - eta * 2 * np.column_stack([error.mean(1), (error * xc[i]).mean(1)])
        if k in caso["pasos"]:
            sobra = e[:, 0] ** 2 + x.var() * e[:, 1] ** 2
            z = (caso["media"][caso["pasos"].index(k)] - teoria[k]) / (sobra.std() / math.sqrt(300))
            cumple(f"simulación con η = {eta}, lotes de {B}, paso {k}: queda a {z:.1f} errores estándar", abs(z) < 5)

# ── 2. Los números escritos a mano ─────────────────────────────────────────────────────────────────────────
borde, potencia, programa = lee("borde.json"), lee("potencia.json"), lee("programa.json")
pend = lambda w: lam * (w - w_opt)
baja = (J(Xc, np.array([y.mean(), 5])) - J(Xc, np.array([y.mean(), 6])))
paso60 = round(pend(60))
razones = [q for s in borde["semillas"] for q in s["razones"]]
N, LAM, P5, LIM = num(n), num(lam, 2), num(-pend(5), 1), num(2 / lam, 3)
f1, pasos9 = 1 - 0.1 * 12, math.log(0.01) / math.log(0.8)
CIEN = num(2 * (10 * x).var() / lam)
FRASES = {
    "leccion/Leccion.tsx": [
        ("5 figuras · {} datos reales", [N]),
        ("En w = 5 vale −{}: si w sube 1, el error debería bajar unos {}. Baja {}, porque la curva se aplana.", [P5, num(-pend(5)), num(baja)]),
        ("El primero mueve w en {} y el noveno en {}.", [num(camino[1] - camino[0], 1), num(camino[9] - camino[8], 1)]),
        ("Estás en w = 60 y la pendiente vale +{}. Con η = {}", [num(paso60), "0,1"]),
        ('"En {}", porque: "La pendiente es positiva, así que w baja: 60 − {} · {} = {}."', [num(60 - 0.1 * paso60, 1), "0,1", num(paso60), num(60 - 0.1 * paso60, 1)]),
        ('"En {}", porque: "Eso es subir', [num(60 + 0.1 * paso60, 1)]),
        ('"En −{}", porque: "Te saltaste', [num(paso60 - 60)]),
        ("Aquí es 2 · varianza del ingreso = {}.", [LAM]),
        ("la curvatura crece {} veces y el límite baja {} veces", [CIEN, CIEN]),
        ("Con κ = {} hacen falta {} pasos para quedar al 1 %. Con κ = {} basta uno.", [num(valles[0]["kappa"]), num(valles[0]["pasos"]), num(valles[2]["kappa"])]),
        ("Con lotes de 1, η no puede pasar de {}. Con todos los datos, de {}.", [num(limites[1], 3), LIM]),
        ("De lotes de 100 a usar todos los datos, el límite solo pasa de {} a {}.", [num(limites[100], 3), LIM]),
        ("Con η = {} y lotes de 10 da {}, y el valor exacto es {}.", ["0,1", num(0.1 / 40 * np.trace(C)), num(piso(0.1, 10))]),
        ("En {} corridas, con {} tasas y {} semillas, la curvatura final quedó entre {} y {} veces el límite.", [num(len(razones)), num(len(borde["semillas"])), num(len(razones) / len(borde["semillas"])), num(min(razones), 2), num(max(razones), 2)]),
        ("Con la primera semilla y η = {}, el error subió en {} de los {} pasos.", ["0,08", num(borde["corridas"][1]["sube"]), num(borde["pasos"])]),
        ("Es una red chica, con {} datos", [num(borde["distritos"])]),
        ("El factor por paso con η = {} es 1 − {} · 12.", ["0,1", "0,1"]),
        ("El límite es 2 ÷ 12 = {}.", [num(2 / 12, 3)]),
        ('bien: "2 ÷ 12 = {}."', [num(2 / 12, 3)]),
        ("Con η = {} el factor es 1 − {} = −{}: cruza el mínimo en cada paso y deja el {} % de la distancia.", ["0,1", num(1.2, 1), num(-f1, 1), num(-100 * f1)]),
        ("0,2² = {} y 0,2³ = {}.", [num(f1**2, 2), num(-(f1**3), 3)]),
        ('"0,2³ = {}, que es {} %."', [num(-(f1**3), 3), num(-100 * f1**3, 1)]),
        ("0,2² = {}: todavía queda el {} %.", [num(f1**2, 2), num(100 * f1**2)]),
        ("Ya alcanza uno antes: 0,2³ = {}.", [num(-(f1**3), 3)]),
        ("η* = 2 ÷ 10 = {} y ρ* = 8 ÷ 10 = {}.", [num(2 / 10, 1), num(8 / 10, 1)]),
        ("ln 0,01 ÷ ln 0,8 = {}, así que hacen falta {} pasos.", [num(pasos9, 1), num(math.ceil(pasos9))]),
        ('bien: "2 ÷ (1 + 9) = {}."', [num(2 / 10, 1)]),
        ("Con esa tasa el factor es {}.", [num(1 - 1 / 9, 3)]),
        ('bien: "0,8²¹ = {}."', [num(0.8**21, 4)]),
        ("0,8²⁰ = {}: le falta un paso.", [num(0.8**20, 4)]),
        ("{} distritos de California, censo de 1990", [N]),
    ],
    "leccion/simbolos.tsx": [
        ("Con el ingreso centrado vale {}.", [num(valles[1]["eta"], 3)]),
        ("En w = 5 vale −{}.", [P5]),
        ("Aquí es 2 · varianza del ingreso = {}.", [LAM]),
        ("Aquí w* = {}.", [num(w_opt, 2)]),
        ("Parte en −{}.", [num(w_opt - 5, 2)]),
    ],
    "leccion/Laboratorio.tsx": [
        ("{} pasos, sin librerías de ML", [num(len(programa["pasos"]))]),
        ("η = {} está muy por debajo del límite de {}.", ["0,05", LIM]),
        ("con η = {} el teorema 1 promete llegar a {}.", ["0,05", num(w_opt + (1 - 0.05 * lam) ** 10 * (5 - w_opt), 2)]),
    ],
    "figuras/FigPaso.tsx": [("los {} distritos de California del censo de 1990. El tono cuenta distritos; el censo corta los precios en {} USD.", [N, num(1000 * y.max())])],
    "figuras/FigLimite.tsx": [("con los {} distritos.", [N])],
    "figuras/FigRuido.tsx": [("sortea su lote entre los {} distritos", [N])],
    "figuras/FigBorde.tsx": [
        ("una red de {} pesos, entrenada", [num(borde["parametros"])]),
        ("{} distritos elegidos con semilla 42, {} pasos de descenso", [num(borde["distritos"]), num(borde["pasos"])]),
    ],
    "figuras/demos.tsx": [
        ("Cada paso deja el {} % de la distancia", [num(100 * (1 - 0.05 * lam))]),
        (">−{} %<", [num(100 * 0.05 * lam)]),
        (">{} %<", [num(100 * (1 - 0.05 * lam))]),
    ],
    "plan/FigSalta.tsx": [("los mismos {} distritos", [N])],
}
# Lo que se elige o viene de una fuente citada, no de una cuenta: parámetros, unidades y cifras de empleo.
DADOS = {
    "leccion/Clase.tsx": "10.000 0,15 0,2 0,5 1,5",
    "leccion/Leccion.tsx": "0,01 0,05 0,1 0,2 0,8",
    "leccion/Laboratorio.tsx": "0,05 0,2 0,25 0,3",
    "figuras/FigPaso.tsx": "0,05 10.000 20.640",
    "figuras/FigLimite.tsx": "0,02 0,1 0,25 0,3",
    "figuras/FigRuido.tsx": "0,005 0,02 0,05 0,1",
    "figuras/FigValle.tsx": "0,01 0,0001",
    "figuras/FigBorde.tsx": "0,08 3.000",
    "figuras/demos.tsx": "0,64",
    "plan/FigMemoria.tsx": "5.120 2.048",
    "plan/FigPotencia.tsx": "0,0000002 1.000 2.000 10.000 20.000 30.000",
    "plan/Plan.tsx": "7,5",
    "plan/textos.ts": "7.693 0,23 0,55 1.000 2.698 7,5 14,7",
}
ESCRITO = re.compile(r"(?<![\w.,#])(?:\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+,\d+)(?![\w.]*\d)")
frases = 0
for archivo in sorted((RAIZ / "src").rglob("*.ts*")):
    nombre = archivo.relative_to(RAIZ / "src").as_posix()
    texto = re.sub(r"\s+", " ", re.sub(r"https?://[^\s\"]+", "", archivo.read_text().replace("\\u00a0", " ")))
    for molde, valores in FRASES.get(nombre, []):
        frase = molde.format(*valores)
        frases += 1
        if frase not in texto:
            fallas.append(f"{nombre}: el texto no dice «{frase}»")
        texto = texto.replace(frase, " ")
    sobran = {t for t in ESCRITO.findall(texto)} - set(DADOS.get(nombre, "").split())
    # En el código, 0.005 es un ajuste del dibujo y no un número que se lea.
    sobran = {t for t in sobran if not re.fullmatch(r"0\.\d{3}", t)}
    if sobran and nombre.split("/")[0] in ("leccion", "figuras", "plan"):
        fallas.append(f"{nombre}: números sin declarar {sorted(sobran)}")

# ── 3. Los archivos de datos ───────────────────────────────────────────────────────────────────────────────
import salidas  # noqa: E402

for c in lee("salidas.json")["corridas"]:
    hace = salidas.corre(eta=c["eta"], pasos=c["pasos"], junta=c["junta"])
    cumple(f"laboratorio con η = {c['eta']} ({c['junta']}): guardado «{c['salida']}», ahora «{hace}»", hace == c["salida"])

z5, z80 = NormalDist().inv_cdf(0.975), NormalDist().inv_cdf(0.8)
for c in potencia["casos"]:
    a, b = potencia["base"], potencia["base"] + c["mejora"]
    if c["mejora"]:
        medio = (a + b) / 2
        igual(f"personas por grupo para +{c['mejora']}", c["falta"], math.ceil(((z5 * math.sqrt(2 * medio * (1 - medio)) + z80 * math.sqrt(a * (1 - a) + b * (1 - b))) / (b - a)) ** 2), 0)
        igual("regla del 16", c["regla"], round(16 * medio * (1 - medio) / (b - a) ** 2), 0)
    for k, sale in enumerate(c["una"], 1):  # la simulación contra la fórmula, con 4 errores estándar de margen
        gente, medio = potencia["salto"] * k, (a + b) / 2
        s0, s1 = math.sqrt(2 * medio * (1 - medio) / gente), math.sqrt((a * (1 - a) + b * (1 - b)) / gente)
        espera = NormalDist().cdf((b - a - z5 * s0) / s1) + NormalDist().cdf((a - b - z5 * s0) / s1)
        cumple(f"A/B +{c['mejora']} con {gente} por grupo: simulado {sale}, fórmula {espera:.4f}", abs(sale - espera) < 4 * math.sqrt(0.25 / potencia["experimentos"]))
cumple("medio punto pide casi cuatro veces la gente de un punto", 3.7 < potencia["casos"][2]["falta"] / potencia["casos"][1]["falta"] < 4)
for c, s in zip(borde["corridas"], borde["semillas"]):
    igual(f"red con η = {c['tasa']}: curvatura final ÷ límite", s["razones"][0], round(float(np.mean(c["curvatura"][-20:])) * c["tasa"] / 2, 3), 2e-3)
llena = 2 * 40 * 5120 * 2 * 2048 / 1e9
cumple("una conversación de OPT-13B ocupa 1,7 GB, como dice el paper de vLLM", round(llena, 1) == 1.7)

# El plan de las 15 lecciones: cada número guardado, por un camino distinto al de lecciones.py.
L = lee("lecciones.json")["numeros"]
orden = np.random.default_rng(42).permutation(n)
te, en = orden[: n // 5], orden[n // 5 :]
igual("precio y correlación", [L["n"], L["test"], L["media"], L["mediana"], L["r"]], [n, len(te), y.sum() / n, np.quantile(y, 0.5), w_opt * x.std() / y.std()], 1e-8)
igual("Literary Digest: la muestra al azar con el mismo error", 100 * math.sqrt(0.62 * 0.38 / L["nef"]), L["digest"], 1e-8)
pib, vida = np.array(L["paisesDatos"]).T
cerca = (pib > 23500) & (pib < 62500)
recta = np.linalg.lstsq(np.column_stack([np.ones(cerca.sum()), pib[cerca]]), vida[cerca], rcond=None)[0]
sobra = (vida - recta[0] - recta[1] * pib) ** 2
igual("recta de los países", [L["paises"], L["fuera"], L["pendiente"], L["rmseDentro"], L["rmseFuera"]], [cerca.sum(), (~cerca).sum(), 1e5 * recta[1], sobra[cerca].mean() ** 0.5, sobra[~cerca].mean() ** 0.5], 1e-4)
for clave, k, e in (("h1", 1, 0.01), ("h10", 10, 0.01), ("h1000", 1000, 0.01), ("h2", 1, 0.02)):  # el primer número de casos que cumple la cota
    riesgo = lambda casos: 2 * k * math.exp(-2 * casos * e**2)
    cumple(f"Hoeffding, {clave}", riesgo(L[clave]) <= 0.05 < riesgo(L[clave] - 1))
ajuste = np.linalg.lstsq(np.column_stack([np.ones(len(en)), x[en]]), y[en], rcond=None)[0]
falla = ajuste[0] + ajuste[1] * x[te] - y[te]
mal = math.sqrt((ajuste[1] ** 2) * x[te].var() + y[te].var() + falla.mean() ** 2)  # el error del broadcasting, en forma cerrada
igual("broadcasting", [L["rmse"], L["rmseMal"], L["rmseMedia"], L["maeA"]], [np.sqrt(np.mean(falla**2)), mal, np.sqrt(np.mean((y[en].mean() - y[te]) ** 2)), np.abs(falla).mean()], 1e-7)
cumple("comparar en los mismos casos achica el error estándar", L["eePar"] < L["eeInd"] / 3 and L["maeB"] < L["maeA"])
igual("rellenar con el promedio", [L["sigma20"], L["r20"] / L["r"]], [math.sqrt(0.8)] * 2, 0.02)
mx, my_, vx, cxy, vy = L["pcaResumen"]
cov, medio = np.array([[vx, cxy], [cxy, vy]]), np.array([mx, my_])
(l1, v1), (l2, v2) = [(s[-1] / s.sum(), u[:, -1]) for s, u in map(np.linalg.eigh, (cov + np.outer(medio, medio), cov))]
igual("componentes principales", [L["pcaCrudo"], L["pcaBien"], L["pcaAngulo"]], [100 * l1, 100 * l2, math.degrees(math.acos(abs(v1 @ v2)))], 1e-6)
eps = np.finfo(float).eps
cumple("el mejor paso de las diferencias finitas", 0.1 < L["adeH"] / (2 * math.sqrt(eps)) < 10 and 0.1 < L["cenH"] / (3 * eps) ** (1 / 3) < 10 and L["cenE"] < L["adeE"] / 100)
igual("con h = 10⁻¹⁶ la derivada sale 0", L["chico"], math.cos(1), 1e-8)
suave = lambda z: np.exp(z - z.max()) / np.exp(z - z.max()).sum()
igual("softmax dos veces", [L[f"piso{k}"] for k in (2, 3, 10)], [-math.log(suave(suave(np.array([1e3] + [0.0] * (k - 1))))[0]) for k in (2, 3, 10)], 1e-8)
igual("sin entrenar", [L["ln7"], L["ln10"]], [-math.log(suave(np.zeros(k))[0]) for k in (7, 10)], 1e-8)
igual("filas que valen", [L["ef001"], L["ef01"], L["ef1"]], [1 / ((1e4 + 1e4 * 9999 * r_) / 1e8) for r_ in (0.001, 0.01, 0.1)], 1e-8)
igual("Berkeley", [L["berkN"], L["berkH"], L["berkM"]], [2691 + 1835, 100 * 1198 / 2691, 100 * 557 / 1835], 1e-8)
piden = np.array([933, 585, 918, 792, 584, 714])  # con las tasas por carrera que publica el paper, redondeadas
igual("Berkeley, con la misma mezcla de carreras", [L["berkHa"], L["berkMa"]], [np.average(t, weights=piden) for t in ([62, 63, 37, 33, 28, 6], [82, 68, 34, 35, 24, 7])], 0.01)
igual("σ de máxima verosimilitud", [L["sigma"], L["perdidaCon"], L["perdidaSin"]], [math.sqrt(ecm), 0.5 + 0.5 * math.log(ecm), ecm / 2e6], 1e-8)
igual("AdamW", [L["adamw"], L["adamwTeoria"]], [math.exp(-0.2)] * 2, 2e-3)
cumple("con Adam, L2 castiga poco al peso de gradiente grande", L["l2Chico"] < 0.01 and L["l2Grande"] > 0.95)
U = np.column_stack([np.ones(n), xc / x.std()])
for clave, castigo in (("castigo01", [0.1, 0.1]), ("libre01", [0, 0.1])):
    t = np.linalg.solve(U.T @ U / n + np.diag(castigo), U.T @ y / n)
    igual(f"ridge, {clave}", L[clave], np.sqrt(np.mean((U @ t - y) ** 2)), 1e-8)
    if castigo[0]:
        igual("ridge que castiga el intercepto", L["baja01"], t[0], 1e-8)
dibujo = np.array(lee("lecciones.json")["figuras"]["sesgo-varianza"]["lineas"][1]["p"])
igual("doble descenso", [L["ddPicoEn"], L["ddPico"], L["dd20"], L["ddFin"]], [dibujo[dibujo[:, 1].argmax(), 0], dibujo[:, 1].max(), dibujo[dibujo[:, 0] == 20][0, 1], dibujo[-1, 1]], 1e-3)
for k in (10, 50, 1000):
    gana = azar.binomial(200, 0.8, (3000, k)).max(1) / 2
    cumple(f"el mejor de {k} modelos iguales", abs(gana.mean() - L[f"mejor{k}"]) < 4 * gana.std() / math.sqrt(3000))
for clave, rho in (("cubre3", 0.3), ("cubre5", 0.5)):
    igual(f"cobertura con ρ = {rho}", L[clave], 100 * (2 * NormalDist().cdf(1.96 / math.sqrt(1 + 19 * rho)) - 1), 0.02)
igual("cobertura contando grupos", L["cubreGrupo"], 95, 0.01)
nodo = next(f for f in json.loads((RAIZ / "../../src/componentes/escenas/datos/muestreo-es.json").read_text())["frases"] if f["id"] == "app")["nodos"][0]
logit = np.log([t["p"] for t in nodo])
igual("temperatura", [L["tokens"], L["t05"], L["t1"], L["t3"]], [len(nodo), *(100 * suave(logit / T).max() for T in (0.5, 1, 3))], 1e-8)


def vecino(antes, z, P=5000, K=100):
    """Clasificar ruido con el vecino más cercano, eligiendo columnas antes o después de partir los datos."""
    X, clase, malas = z.standard_normal((50, P)), np.repeat([0, 1], 25), 0
    for va in np.array_split(z.permutation(50), 5):
        tr = np.setdiff1d(np.arange(50), va)
        ve = np.arange(50) if antes else tr
        cols = np.argsort(-np.abs(((X[ve] - X[ve].mean(0)) * (clase[ve] - clase[ve].mean())[:, None]).sum(0) / X[ve].std(0)))[:K]
        malas += sum(clase[tr][np.linalg.norm(X[np.ix_(tr, cols)] - X[i, cols], axis=1).argmin()] != clase[i] for i in va)
    return 2 * malas


cumple("elegir columnas antes de validar", abs(np.mean([vecino(True, azar) for _ in range(20)]) - L["cvMal"]) < 3 and abs(np.mean([vecino(False, azar) for _ in range(20)]) - L["cvBien"]) < 12)

# Los archivos que se escriben solos tienen que estar al día con su programa.
for programa_, hechos in (("cobertura.py", ("cobertura.json", "cobertura.md")), ("cobertura_ai.py", ("cobertura-ai.json", "cobertura-ai.md")), ("cobertura_ds.py", ("cobertura-ds.json", "cobertura-ds.md")), ("lecciones.py", ("lecciones.json", "lecciones.md"))):
    antes = [(f, f.read_text()) for f in (AQUI / hechos[0], RAIZ / "../../docs/nivel-doctorado" / hechos[1])]
    subprocess.run([sys.executable, str(AQUI / programa_)], check=True, capture_output=True)
    for f, texto in antes:
        cumple(f"{f.name} estaba atrasado: ya quedó al día, vuelve a armar la página", f.read_text() == texto)

print(f"{hechas} cuentas y {frases} frases revisadas con NumPy {np.__version__}: {'todo coincide' if not fallas else f'{len(fallas)} no coinciden'}")
for f in fallas:
    print("MAL ", f)
sys.exit(bool(fallas))
