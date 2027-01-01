"""El plan de cada una de las 15 lecciones publicadas: qué se corrige, cómo se mueve, qué se demuestra y qué falla trae.

  python3 datos/lecciones.py housing.csv lifesat_full.csv   → recalcula los números y las figuras (unos 15 segundos)
  python3 datos/lecciones.py                                → solo reescribe los textos, con los números ya guardados

Escribe datos/lecciones.json (lo que dibuja la página) y docs/nivel-doctorado/lecciones.md.
Los dos archivos salen de https://github.com/ageron/data: housing/housing.csv y lifesat/lifesat_full.csv.
Ningún texto lleva un número escrito a mano si se puede calcular: sale de N.
"""
import csv, json, math, re, sys
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
DOCS = AQUI.parents[2] / "docs" / "nivel-doctorado"


def num(v, d=0):
    """Como lo escribe la página: coma decimal, punto de miles y el signo menos de verdad."""
    return f"{v:,.{d}f}".replace(",", "_").replace(".", ",").replace("_", ".").replace("-", "−")


def corto(v, cifras=5):
    return float(f"{float(v):.{cifras}g}")


def linea(nombre, color, xs, ys, **mas):
    return dict(n=nombre, c=color, p=[[corto(a), corto(b)] for a, b in zip(xs, ys)], **mas)


def punto(x, y, rotulo="", color="tinta", lado="der", **mas):
    return dict(x=corto(x), y=corto(y), t=rotulo, c=color, l=lado, **mas)


# ── Los cálculos ───────────────────────────────────────────────────────────────────────────────────────────
def calcula(casas, paises):
    N, F = {}, {}
    rmse = lambda a, b: math.sqrt(np.mean((a - b) ** 2))
    filas = list(csv.DictReader(open(casas)))
    cols = ["longitude", "latitude", "housing_median_age", "total_rooms", "total_bedrooms", "population", "households", "median_income", "median_house_value"]
    D = np.array([[float(f[c]) if f[c] else np.nan for c in cols] for f in filas])
    n, ing, pre = len(D), D[:, 7], D[:, 8] / 1000
    orden = np.random.default_rng(42).permutation(n)
    te, en = orden[: n // 5], orden[n // 5 :]
    N.update(n=n, test=len(te), media=pre.mean(), mediana=float(np.median(pre)), r=float(np.corrcoef(ing, pre)[0, 1]))

    # 1 · El mapa del ML: una muestra sesgada no mejora con más gente
    p, error = 0.62, 0.62 - 0.43
    N.update(digest=100 * error, digestN=2.4e6, nef=p * (1 - p) / error**2, azar=100 * math.sqrt(p * (1 - p) / 2.4e6))
    gente = np.logspace(0, 7, 57)
    F["mapa-del-ml"] = dict(
        titulo="2,4 millones de respuestas sesgadas valen lo que unas pocas al azar",
        x=dict(de=1, a=1e7, log=True, titulo="Personas encuestadas", corto="Personas"),
        y=dict(de=0.01, a=100, log=True, titulo="Error típico (puntos porcentuales)", corto="Error (puntos)"),
        lineas=[linea("al azar", 1, gente, 100 * np.sqrt(p * (1 - p) / gente)), linea("el mismo error que el Digest", "tenue", [N["nef"], 2.4e6], [N["digest"]] * 2, rayas=True)],
        puntos=[punto(2.4e6, N["digest"], "Literary Digest", 2, "izq"), punto(N["nef"], N["digest"], f"{num(N['nef'], 1)} al azar", 1, "der")],
        pie="Línea: p = 62 % y una muestra al azar. Punto: lo que predijo la revista en 1936 contra el resultado.",
    )
    L = list(csv.DictReader(open(paises)))
    pib, sat = (np.array([float(r[c]) for r in L]) for c in ("GDP per capita (USD)", "Life satisfaction"))
    dentro = (pib > 23500) & (pib < 62500)
    b, a = np.polyfit(pib[dentro], sat[dentro], 1)
    N["paisesDatos"] = [[round(float(u)), float(v)] for u, v in zip(pib, sat)]  # los 36 países, para rehacer la recta al comprobar
    N.update(paises=int(dentro.sum()), fuera=int((~dentro).sum()), pendiente=b * 1e5, rmseDentro=rmse(a + b * pib[dentro], sat[dentro]), rmseFuera=rmse(a + b * pib[~dentro], sat[~dentro]))

    # 2 · Roles: dos conteos de avisos, citados (no calculados)
    avisos = {"Python": (63.2, 76), "SQL": (48.3, 18), "Machine learning": (47.7, 70)}
    F["ml-engineer-o-data-scientist"] = dict(
        titulo="SQL separa los dos avisos más que Python",
        barras=[dict(t=k, v=[dict(n="data scientist", c=2, v=a), dict(n="ML engineer", c=1, v=b)]) for k, (a, b) in avisos.items()], tope=100, unidad=" %", dec=0,
        pie="Data scientist: InterviewStack, 7.693 avisos, junio de 2026. ML engineer: Jobpedia, 648 avisos, diciembre de 2026. Son dos fuentes: compara el patrón, no el decimal.",
    )
    N.update(sqlDS=48.3, sqlMLE=18)

    # 3 · Proyecto: cuántos casos de prueba hacen falta (Hoeffding y la cota de la unión)
    hoeffding = lambda k, e, d=0.05: math.ceil(math.log(2 * k / d) / (2 * e**2))
    modelos = np.unique(np.round(np.logspace(0, 3, 40)))
    N.update(h1=hoeffding(1, 0.01), h10=hoeffding(10, 0.01), h1000=hoeffding(1000, 0.01), h2=hoeffding(1, 0.02))
    F["proyecto-de-punta-a-punta"] = dict(
        titulo="Comparar mil modelos pide casi el triple de casos de prueba",
        x=dict(de=1, a=1000, log=True, titulo="Modelos que comparas", corto="Modelos"),
        y=dict(de=0, a=60000, titulo="Casos de prueba para ±1 punto", corto="Casos para ±1 punto"),
        lineas=[linea("casos que hacen falta", 1, modelos, [hoeffding(k, 0.01) for k in modelos])],
        puntos=[punto(1, N["h1"], num(N["h1"]), 1, "der"), punto(1000, N["h1000"], num(N["h1000"]), 1, "izq")],
        pie="Cota de Hoeffding con 95 % de confianza para todos a la vez. Es una garantía: casi siempre bastan menos.",
    )
    X1, y1 = None, np.repeat([0, 1], 25)

    def elige(antes, semilla, P=5000, K=100, pliegues=5):
        z = np.random.default_rng(semilla)
        X, o, malas = z.standard_normal((50, P)), z.permutation(50), 0

        def mejores(i):
            c = np.abs((X[i] - X[i].mean(0)).T @ (y1[i] - y1[i].mean())) / X[i].std(0)
            return np.argpartition(-c, K)[:K]

        todas = mejores(np.arange(50)) if antes else None
        for f in range(pliegues):
            va = o[f::pliegues]
            tr = np.setdiff1d(o, va)
            m = todas if antes else mejores(tr)
            d = ((X[np.ix_(va, m)][:, None] - X[np.ix_(tr, m)][None]) ** 2).sum(-1)
            malas += (y1[tr][d.argmin(1)] != y1[va]).sum()
        return malas / 50

    N.update(cvMal=100 * np.mean([elige(True, s) for s in range(50)]), cvBien=100 * np.mean([elige(False, s) for s in range(50)]))

    # 4 · Herramientas: una columna (n, 1) contra una lista (n,)
    w, c = np.polyfit(ing[en], pre[en], 1)
    sale = w * ing[te] + c
    N.update(rmse=rmse(sale, pre[te]), rmseMal=rmse(sale, pre[te][:, None]), rmseMedia=rmse(pre[en].mean(), pre[te]), mega=len(te) ** 2 * 8 / 1e6)
    F["herramientas-del-ml"] = dict(
        titulo="Con una columna mal puesta, el modelo parece peor que no tener modelo",
        barras=[
            dict(t="Modelo, bien medido", v=[dict(n="", c=1, v=N["rmse"])]),
            dict(t="Predecir el promedio", v=[dict(n="", c="tenue", v=N["rmseMedia"])]),
            dict(t="El mismo modelo, restado mal", v=[dict(n="", c=2, v=N["rmseMal"])]),
        ],
        tope=150, unidad="", dec=1,
        pie=f"Error (RMSE) en miles de USD, en {num(len(te))} distritos apartados. El error no avisa: solo cambia el número.",
    )

    # 5 · Repaso de datos: rellenar con el promedio
    z = np.random.default_rng(42)
    partes, sigmas, erres = [0.1, 0.2, 0.3, 0.4, 0.5], [], []
    for q in partes:
        falta = z.random(n) < q
        x = np.where(falta, ing[~falta].mean(), ing)
        sigmas.append(x.std() / ing.std())
        erres.append(np.corrcoef(x, pre)[0, 1] / N["r"])
    N.update(sigma20=sigmas[1], r20=erres[1] * N["r"], faltan=int(np.isnan(D[:, 4]).sum()), tope=int((D[:, 8] >= 500001).sum()))
    q = np.linspace(0, 0.6, 31)
    F["repaso-datos"] = dict(
        titulo="Rellenar con el promedio achica la variación, y se sabe cuánto",
        x=dict(de=0, a=0.6, titulo="Parte de los datos que rellenas", corto="Parte rellenada", por100=True, marcas=[0, 0.2, 0.4, 0.6]),
        y=dict(de=0.6, a=1, titulo="Lo que queda de σ y de la correlación", corto="Lo que queda", por100=True, marcas=[0.6, 0.7, 0.8, 0.9, 1]),
        lineas=[linea("√(1 − p), la demostración", 1, q, np.sqrt(1 - q))],
        puntos=[punto(a, b, "", 2, r=8) for a, b in zip(partes, sigmas)] + [punto(a, b, "", "tinta", r=4) for a, b in zip(partes, erres)],
        leyenda=[dict(n="σ medida", c=2), dict(n="correlación medida", c="tinta")],
        pie=f"Ingreso de los {num(n)} distritos, borrado al azar y rellenado con el promedio. Vale si lo que falta, falta al azar.",
    )

    # 6 · Álgebra lineal: componentes principales sin restar el promedio
    XY = D[:, :2]
    medio = XY.mean(0)

    def componente(X):
        _, s, vt = np.linalg.svd(X, full_matrices=False)
        return s[0] ** 2 / (s**2).sum(), vt[0] * np.sign(vt[0][1])

    (crudo, v1), (bien, v2) = componente(XY), componente(XY - medio)
    N.update(pcaCrudo=100 * crudo, pcaBien=100 * bien, pcaAngulo=math.degrees(math.acos(abs(v1 @ v2))), pcaCoseno=abs(v1 @ medio) / np.linalg.norm(medio))
    N["pcaResumen"] = [*medio.tolist(), *np.cov(XY.T, bias=True)[[0, 0, 1], [0, 1, 1]].tolist()]
    muestra = np.random.default_rng(42).choice(n, 420, replace=False)
    F["algebra-lineal"] = dict(
        titulo="Sin restar el promedio, la línea no sigue a los datos",
        x=dict(de=-125, a=-114, titulo="Longitud (grados)", corto="Longitud"),
        y=dict(de=32, a=42.5, titulo="Latitud (grados)", corto="Latitud"),
        iguales=True,
        nube=[[round(float(a), 2), round(float(b), 2)] for a, b in XY[muestra]],
        ejes=[dict(n="sin centrar", c=2, de=(medio - 4.4 * v1).round(3).tolist(), a=(medio + 4.4 * v1).round(3).tolist()), dict(n="centrado", c=1, de=(medio - 5.2 * v2).round(3).tolist(), a=(medio + 5.2 * v2).round(3).tolist())],
        pie=f"420 de los {num(n)} distritos de California. Las dos líneas se calculan con todos.",
    )

    # 7 · Derivadas: el error de las diferencias finitas, por el tamaño del paso
    hs = [10.0**-k for k in range(1, 17)]
    ade = [abs((math.sin(1 + h) - math.sin(1)) / h - math.cos(1)) for h in hs]
    cen = [abs((math.sin(1 + h) - math.sin(1 - h)) / (2 * h) - math.cos(1)) for h in hs]
    N.update(adeH=hs[int(np.argmin(ade))], adeE=min(ade), cenH=hs[int(np.argmin(cen))], cenE=min(cen), chico=ade[-1])
    F["derivadas-y-gradientes"] = dict(
        titulo="Un paso más chico deja de ayudar, y después estropea",
        x=dict(de=1e-16, a=1e-1, log=True, titulo="Tamaño del paso h", corto="Paso h"),
        y=dict(de=1e-12, a=1, log=True, titulo="Error de la derivada", corto="Error"),
        lineas=[linea("hacia adelante", 2, hs, ade, marca=True), linea("centrada", 1, hs, cen, marca=True)],
        puntos=[],
        pie="Derivada de sen(x) en x = 1 con números de 64 bits. La bajada es del método; la subida, del redondeo.",
    )

    # 8 · Descenso de gradiente: ya está en la muestra (datos/borde.json)
    borde = json.loads((AQUI / "borde.json").read_text())
    F["descenso-de-gradiente"] = dict(
        titulo="La curvatura sube hasta el límite de su tasa y se queda ahí",
        x=dict(de=0, a=borde["pasos"], titulo="Paso del entrenamiento", corto="Paso"),
        y=dict(de=0, a=50, titulo="Curvatura mayor de la pérdida", corto="Curvatura"),
        lineas=[linea(f"η = {num(c['tasa'], 2)}", k, [i * borde["cada"] for i in range(0, len(c["curvatura"]), 2)], c["curvatura"][::2]) for k, c in zip((1, 3, 2), borde["corridas"])]
        + [linea("", "tenue", [0, borde["pasos"]], [2 / c["tasa"]] * 2, rayas=True) for c in borde["corridas"]],
        puntos=[],
        pie=f"Una red de {num(borde['parametros'])} pesos entrenada tres veces. Cada línea de rayas es el límite 2 ÷ η de una tasa.",
    )

    # 9 · Entropía: softmax aplicado dos veces
    clases = np.unique(np.round(np.logspace(math.log10(2), 3, 40)))
    piso = lambda k: math.log(1 + (k - 1) / math.e)
    N.update(piso2=piso(2), piso3=piso(3), piso10=piso(10), ln10=math.log(10), ln7=math.log(7), rebalsa=math.log(np.finfo(np.float32).max))
    F["entropia-y-perdidas"] = dict(
        titulo="Con softmax dos veces, la pérdida nunca llega a cero",
        x=dict(de=2, a=1000, log=True, titulo="Cantidad de clases K", corto="Clases", marcas=[2, 10, 100, 1000]),
        y=dict(de=0, a=7, titulo="Pérdida", corto="Pérdida"),
        lineas=[linea("sin entrenar, ln K", "tenue", clases, np.log(clases), rayas=True), linea("lo mejor con softmax doble", 2, clases, [piso(k) for k in clases]), linea("lo mejor, bien hecho", 1, [2, 1000], [0, 0])],
        puntos=[punto(10, N["piso10"], num(N["piso10"], 3), 2, "der")],
        pie="Un modelo que acierta siempre y con total seguridad. Cálculo exacto: ln(1 + (K − 1) ÷ e).",
    )

    # 10 · Probabilidad: cuántos datos nuevos valen n datos parecidos
    valen = lambda k, rho: k / (1 + (k - 1) * rho)
    ns = np.logspace(0, 6, 49)
    N.update(ef01=valen(10000, 0.01), ef001=valen(10000, 0.001), ef1=valen(10000, 0.1))
    H = np.array([[825, 512], [560, 353], [325, 120], [417, 138], [191, 53], [373, 22]])
    M = np.array([[108, 89], [25, 17], [593, 202], [375, 131], [393, 94], [341, 24]])
    todos = H[:, 0] + M[:, 0]
    tasa = lambda T: 100 * T[:, 1].sum() / T[:, 0].sum()
    ajusta = lambda T: 100 * (T[:, 1] / T[:, 0] * todos).sum() / todos.sum()
    N.update(berkH=tasa(H), berkM=tasa(M), berkHa=ajusta(H), berkMa=ajusta(M), berkN=int(todos.sum()))
    F["probabilidad-para-ml"] = dict(
        titulo="Diez mil filas parecidas pueden valer 99",
        x=dict(de=1, a=1e6, log=True, titulo="Filas que tienes", corto="Filas"),
        y=dict(de=1, a=1e6, log=True, titulo="Filas independientes que valen", corto="Filas que valen"),
        lineas=[linea("si fueran independientes", "tenue", [1, 1e6], [1, 1e6], rayas=True)] + [linea(f"ρ = {num(rho, d)}", k, ns, valen(ns, rho)) for k, rho, d in ((1, 0.001, 3), (3, 0.01, 2), (2, 0.1, 1))],
        puntos=[punto(1e4, N["ef01"], num(N["ef01"]), 3, "aba")],
        pie="ρ es cuánto se parecen dos filas del mismo grupo. Fórmula exacta: n ÷ (1 + (n − 1)ρ).",
    )

    # 11 · Máxima verosimilitud: la pérdida con σ, con y sin su logaritmo
    w, b = np.polyfit(ing, pre, 1)
    s2 = float(np.mean((pre - w * ing - b) ** 2))
    ss = np.logspace(math.log10(40), math.log10(1000), 49)
    N.update(sigma=math.sqrt(s2), perdidaCon=0.5 + math.log(math.sqrt(s2)), perdidaSin=s2 / (2 * 1000**2))
    F["maxima-verosimilitud"] = dict(
        titulo="Sin el log σ, la mejor respuesta es «no sé nada»",
        x=dict(de=40, a=1000, log=True, titulo="σ que declara el modelo (miles de USD)", corto="σ (miles de USD)", marcas=[50, 100, 200, 500, 1000]),
        y=dict(de=0, a=8, titulo="Pérdida por distrito", corto="Pérdida"),
        lineas=[linea("completa", 1, ss, s2 / (2 * ss**2) + np.log(ss)), linea("sin el log σ", 2, ss, s2 / (2 * ss**2))],
        puntos=[punto(N["sigma"], N["perdidaCon"], f"mínimo en {num(N['sigma'], 1)}", 1, "aba")],
        pie=f"Precio según ingreso en los {num(n)} distritos. Se quitó la constante ½ ln 2π, que no cambia el mínimo.",
    )

    # 12 · Bayes: el castigo a los pesos con Adam + L2 y con AdamW
    tam = np.logspace(-2, 1, 13)[:, None]

    def decae(junto, pesos=1500, lam=0.01, eta=0.01, pasos=2000):
        z = np.random.default_rng(0)
        W, m, v = np.ones((len(tam), pesos)), 0.0, 0.0
        for t in range(1, pasos + 1):
            g = tam * z.standard_normal(W.shape) + (lam * W if junto else 0)  # solo ruido: nada más mueve al peso
            m, v = 0.9 * m + 0.1 * g, 0.999 * v + 0.001 * g * g
            W = W - eta * (m / (1 - 0.9**t)) / (np.sqrt(v / (1 - 0.999**t)) + 1e-8) - (0 if junto else eta * lam * W)
        return W.mean(1)

    conL2, conW = decae(True), decae(False)
    N.update(l2Chico=float(conL2[0]), l2Grande=float(conL2[-1]), adamw=float(conW.mean()), adamwTeoria=(1 - 0.01 * 0.01) ** 2000)
    F["bayes-y-modelos-generativos"] = dict(
        titulo="Con Adam, L2 casi no castiga a los pesos de gradiente grande",
        x=dict(de=0.01, a=10, log=True, titulo="Tamaño del gradiente de ese peso", corto="Tamaño del gradiente"),
        y=dict(de=0, a=1, titulo="Lo que queda del peso (partió en 1)", corto="Lo que queda del peso"),
        lineas=[linea("Adam con L2", 2, tam[:, 0], conL2, marca=True), linea("AdamW", 1, tam[:, 0], conW, marca=True)],
        puntos=[],
        pie="Simulación: 1.500 pesos por punto, gradiente de puro ruido, λ = η = 0,01 y 2.000 pasos.",
    )
    x = (ing - ing.mean()) / ing.std()
    N.update(baja01=pre.mean() / 1.1, castigo01=rmse(pre.mean() / 1.1 + (x * pre).mean() / 1.1 * x, pre), libre01=rmse(pre.mean() + (x * pre).mean() / 1.1 * x, pre))

    # 13 · Sesgo y varianza: doble descenso con rasgos ReLU al azar
    G = D[~np.isnan(D).any(1)]
    objetivo = G[:, 8] / 1000
    R = G[:, :8].copy()
    R[:, 3:7] = np.log(R[:, 3:7])
    R = (R - R.mean(0)) / R.std(0)
    parametros = [5, 10, 20, 40, 60, 80, 90, 95, 100, 105, 110, 120, 150, 200, 300, 500, 1000, 2000, 4000]
    sale = np.zeros((20, len(parametros), 2))
    for k in range(20):
        z = np.random.default_rng(k)
        o = z.permutation(len(G))
        e, t = o[:100], o[100:4100]
        W, d = z.standard_normal((8, 4000)) / math.sqrt(8), z.uniform(-1, 1, 4000)
        Ze, Zt, mu = np.maximum(R[e] @ W + d, 0), np.maximum(R[t] @ W + d, 0), objetivo[e].mean()
        for j, q in enumerate(parametros):
            coef = np.linalg.lstsq(Ze[:, :q], objetivo[e] - mu, rcond=None)[0]
            sale[k, j] = rmse(Ze[:, :q] @ coef + mu, objetivo[e]), rmse(Zt[:, :q] @ coef + mu, objetivo[t])
    dd = np.median(sale, 0)
    N.update(dd20=dd[2, 1], ddPico=dd[parametros.index(100), 1], ddFin=dd[-1, 1], ddPicoEn=parametros[int(dd[:, 1].argmax())], ddCero=parametros[int(np.argmax(dd[:, 0] < 0.01))])
    F["sesgo-varianza"] = dict(
        titulo="El error explota cuando hay tantos parámetros como datos, y después baja",
        x=dict(de=5, a=4000, log=True, titulo="Parámetros del modelo", corto="Parámetros", marcas=[10, 100, 1000]),
        y=dict(de=0, a=800, titulo="Error (RMSE, miles de USD)", corto="Error (miles de USD)"),
        lineas=[linea("entrenamiento", "tenue", parametros, dd[:, 0], marca=True), linea("distritos nuevos", 1, parametros, dd[:, 1], marca=True)],
        puntos=[],
        pie="Cien distritos de California para entrenar. Mediana de 20 repeticiones con rasgos ReLU al azar.",
    )

    def mejor(k, casos=200, p=0.8):
        """El acierto esperado del mejor de k modelos iguales: E[máx] = Σ P(máx ≥ j), con la binomial exacta."""
        pmf = np.array([math.comb(casos, j) * p**j * (1 - p) ** (casos - j) for j in range(casos + 1)])
        menor = np.concatenate([[0], np.cumsum(pmf)[:-1]])  # P(X < j)
        return 100 * sum(1 - menor[j] ** k for j in range(1, casos + 1)) / casos

    N.update(mejor10=mejor(10), mejor50=mejor(50), mejor1000=mejor(1000))

    # 14 · Inferencia: filas en grupos, y dos modelos en los mismos casos
    def cubre(rho, grupos=50, m=20, veces=20000):
        z = np.random.default_rng(0)
        u = math.sqrt(rho) * z.standard_normal((veces, grupos, 1)) + math.sqrt(1 - rho) * z.standard_normal((veces, grupos, m))
        x, g = u.reshape(veces, -1), u.mean(2)
        medio = np.abs(x.mean(1))
        return [(medio < 1.959964 * s).mean() for s in (x.std(1, ddof=1) / math.sqrt(grupos * m), g.std(1, ddof=1) / math.sqrt(grupos))]

    rhos = [0, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5]
    filas_, grupos_ = np.array([cubre(r) for r in rhos]).T
    N.update(cubre3=100 * filas_[rhos.index(0.3)], cubre5=100 * filas_[-1], cubreGrupo=100 * grupos_.mean())
    F["repaso-inferencia"] = dict(
        titulo="Si las filas vienen en grupos, el 95 % deja de ser 95 %",
        x=dict(de=0, a=0.5, titulo="Cuánto se parecen las filas de un grupo (ρ)", corto="Parecido en el grupo (ρ)", marcas=[0, 0.1, 0.2, 0.3, 0.4, 0.5]),
        y=dict(de=0.4, a=1, titulo="Intervalos que contienen el valor real", corto="Intervalos que aciertan", por100=True, marcas=[0.4, 0.6, 0.8, 1]),
        lineas=[linea("lo prometido", "tenue", [0, 0.5], [0.95, 0.95], rayas=True), linea("contando filas", 2, rhos, filas_, marca=True), linea("contando grupos", 1, rhos, grupos_, marca=True)],
        puntos=[],
        pie="Simulación: 50 grupos de 20 filas, 20.000 veces por punto.",
    )

    def falla_abs(C):
        X = np.column_stack([np.ones(n)] + C)
        return np.abs(X[te] @ np.linalg.lstsq(X[en], pre[en], rcond=None)[0] - pre[te])

    a, b = falla_abs([ing]), falla_abs([ing, D[:, 2], D[:, 3] / D[:, 6]])
    N.update(maeA=a.mean(), maeB=b.mean(), eePar=(a - b).std(ddof=1) / math.sqrt(len(te)), eeInd=math.sqrt((a.var(ddof=1) + b.var(ddof=1)) / len(te)))

    # 15 · Cómo funciona un LLM: la temperatura divide logits, no probabilidades
    frase = next(f for f in json.loads((AQUI.parents[2] / "src/componentes/escenas/datos/muestreo-es.json").read_text())["frases"] if f["id"] == "app")
    ps = np.array([t["p"] for t in frase["nodos"][0]])
    ps = ps / ps.sum()
    con = lambda T: float((ps ** (1 / T)).max() / (ps ** (1 / T)).sum())
    ts = np.linspace(0.1, 3, 59)
    N.update(tokens=len(ps), t1=100 * con(1), t05=100 * con(0.5), t3=100 * con(3))
    F["como-funciona-un-llm"] = dict(
        titulo="Dividir las probabilidades por T no cambia nada",
        x=dict(de=0, a=3, titulo="Temperatura T", corto="Temperatura T", marcas=[0, 1, 2, 3]),
        y=dict(de=0, a=1, titulo="Probabilidad del token más probable", corto="Token más probable", por100=True, marcas=[0, 0.25, 0.5, 0.75, 1]),
        lineas=[linea("logits ÷ T, lo correcto", 1, ts, [con(t) for t in ts]), linea("probabilidades ÷ T, la falla", 2, [0.1, 3], [con(1)] * 2)],
        puntos=[punto(1, con(1), "con T = 1 son iguales", "tinta", "der")],
        pie=f"deepseek-r1:8b en tu computador, primer token de «La app se cierra…». Entre los {len(ps)} tokens que guardó el laboratorio.",
    )
    assert N["ddPicoEn"] == 100 and N["ddCero"] == 100, "el pico del doble descenso se movió"
    assert abs(N["cubreGrupo"] - 95) < 1 and N["pcaCoseno"] > 0.9999
    return {k: (corto(v, 9) if isinstance(v, (float, np.floating)) else v) for k, v in N.items()}, F


# ── Los textos ─────────────────────────────────────────────────────────────────────────────────────────────
def hoy(m):
    """Qué hace hoy el dibujo al cambiar de paso, medido en producción por pruebas/movimiento.mjs."""
    if m["pasos"] in (m["salta"], m["quieto"]):
        return f"Los {m['pasos']} cambios de paso saltan." if m["salta"] else f"En los {m['pasos']} cambios de paso, el dibujo queda quieto."
    partes = [f"{m['salta']} salta{'n' * (m['salta'] > 1)}"] * (m["salta"] > 0) + [f"{m['mueve']} se mueve{'n' * (m['mueve'] > 1)}"] * (m["mueve"] > 0)
    partes += [f"en {m['quieto']} el dibujo queda quieto"] * (m["quieto"] > 0)
    return f"De {m['pasos']} cambios de paso, {', '.join(partes[:-1])} y {partes[-1]}."


def fichas(N):
    A = "https://arxiv.org/abs/"
    sin = "La auditoría no encontró errores en esta lección."
    yield dict(
        id="mapa-del-ml", curso="ML 01", t="El mapa del ML",
        corrige=[(2, f"En «Los países que faltaban», la recta sale recortada. Su pendiente se ve como {num(5 / 1.15, 2)} × 10⁻⁵ en vez de {num(N['pendiente'], 2)} × 10⁻⁵."), "Los mandos de la recta quedan hasta a 52 px de su línea.", "Las barras del Literary Digest mezclan dos escalas.", "El ciclo del refuerzo termina en una flecha sin destino."],
        mueve="Los mismos puntos pasan de una forma de aprender a otra: su etiqueta aparece, se borra o llega tarde.",
        demuestra=("Cuánto vale una muestra sesgada", f"n efectivo = p(1 − p) ÷ error². El tamaño no entra en la fórmula: por eso el Digest vale {num(N['nef'], 1)} personas."),
        rehace=[("Meng (2018)", "https://www.projecteuclid.org/euclid.aoas/1532743473", "2,3 millones de respuestas voluntarias, con un sesgo mínimo, valen como unas 400 al azar.")],
        falla=("Medir la recta con los mismos países que la ajustaron", f"Error {num(N['rmseDentro'], 2)} en esos {N['paises']}; {num(N['rmseFuera'], 2)} en los {N['fuera']} que quedaron fuera."),
        problemas=["Tres casos nuevos: di qué forma de aprender usa cada uno y qué dato le falta.", "Una encuesta web de 500.000 personas falla por 5 puntos. ¿A cuántas al azar equivale?", "Demuestra que duplicar las respuestas no baja el sesgo."],
    )
    yield dict(
        id="ml-engineer-o-data-scientist", curso="ML 02", t="ML engineer o data scientist",
        corrige=["Las barras del examen dibujan el 28 % como si fuera el total."],
        mueve="Al cambiar de rol, cada barra crece o baja desde donde estaba, y se ve qué tarea cambia de manos.",
        demuestra=("No lleva teorema: lleva evidencia", "Cada afirmación sobre un rol cita avisos contados o un estudio, con fecha."),
        rehace=[("Shankar et al. (2022)", A + "2209.09125", "Entrevistaron a 18 ML engineers. Se clasifican tareas reales en velocidad, validación y versiones.")],
        falla=("Un aviso con el título equivocado", f"Dice «data scientist» y pide mantener modelos en producción. SQL aparece en {num(N['sqlDS'])} % de unos avisos y {num(N['sqlMLE'])} % de los otros."),
        problemas=["Seis avisos sin título: di de qué rol es cada uno y qué tarea lo delata.", "Compara tu perfil con un aviso real y elige qué aprender primero.", "Velocidad y validación chocan en un lanzamiento. Defiende tu decisión en dos minutos."],
    )
    yield dict(
        id="proyecto-de-punta-a-punta", curso="ML 03", t="Un proyecto de punta a punta",
        corrige=[(4, "«Casi todos los distritos valen entre 120.000 y 265.000»: entre esos valores está la mitad."), "Llama «medio» a lo que son medianas.", "Dice que aparta el 20 %, y son 105 de 600."],
        mueve="Una misma tabla recorre los ocho pasos: se parte, se limpia, se ajusta y se mide. Hoy avanza la línea, no los datos.",
        demuestra=("Cuántos casos de prueba hacen falta", f"Cota de Hoeffding: {num(N['h1'])} casos para ±1 punto con un modelo, y {num(N['h1000'])} si comparas mil."),
        rehace=[("Recht et al. (2019)", A + "1902.10811", "Con un test nuevo, los modelos de ImageNet pierden de 11 % a 14 % de acierto. Su orden casi no cambia.")],
        falla=("Elegir las columnas con todos los datos, antes de validar", f"En datos al azar parece que te equivocas {num(N['cvMal'], 1)} % de las veces. Bien hecho, {num(N['cvBien'])} %: no hay nada que aprender."),
        problemas=[f"¿Cuántos casos hacen falta para ±2 puntos? ({num(N['h2'])})", "Encuentra la fuga en un `Pipeline` que escala antes de partir los datos.", "Demuestra la cota de la unión y por qué el costo crece con ln k."],
    )
    yield dict(
        id="herramientas-del-ml", curso="ML 04", t="Las herramientas del ML",
        corrige=[sin, "Trae un bloque de código SQL: pasa a palabras y a una figura que filtra y agrupa."],
        mueve="Al entrenar y al predecir, los números viajan de la tabla al modelo y de vuelta. Hoy cambia el texto.",
        demuestra=("La regla de broadcasting", "Dos formas encajan si, de derecha a izquierda, cada largo es igual o uno de los dos es 1."),
        rehace=[("Harris et al. (2020)", "https://www.nature.com/articles/s41586-020-2649-2", "El paper de NumPy en Nature. Se rehace su figura 1: cómo se recorta, se estira y se suma un arreglo.")],
        falla=("Restar una columna (n, 1) a una lista (n,)", f"NumPy arma {num(N['test'])} × {num(N['test'])} restas sin avisar. El error pasa de {num(N['rmse'], 1)} a {num(N['rmseMal'], 1)} mil USD."),
        problemas=["Di la forma del resultado de cinco operaciones antes de correrlas.", "Explica por qué calcular la tabla entera de una vez le gana a ir fila por fila.", "Demuestra que ese error mal hecho siempre vale √(var(ŷ) + var(y) + sesgo²)."],
    )
    yield dict(
        id="repaso-datos", curso="ML 05", t="Repaso · Datos",
        corrige=[sin],
        mueve="Al tapar un dato, su punto se apaga y reaparece donde lo pone cada salida: fuera, sin columna o en el promedio.",
        demuestra=("Rellenar con el promedio", "Si falta una parte p al azar, la desviación y la correlación quedan multiplicadas por √(1 − p)."),
        rehace=[("Matejka y Fitzmaurice (2017)", "https://www.research.autodesk.com/publications/same-stats-different-graphs/", "Mover los puntos cambia el dibujo entero sin tocar promedio, desviación ni correlación.")],
        falla=("Rellenar el 20 % de los ingresos con el promedio", f"La correlación con el precio baja de {num(N['r'], 2)} a {num(N['r20'], 2)}, y nada avisa."),
        problemas=["¿Qué le pasa al promedio, a la mediana y a σ si rellenas con el promedio?", "Tres tablas con huecos: borra, rellena o marca, y defiende por qué.", "Demuestra el factor √(1 − p) para la correlación."],
    )
    yield dict(
        id="algebra-lineal", curso="ML 06", t="Álgebra lineal",
        corrige=[(8, "«Las columnas de V son los componentes principales»: solo si antes restas el promedio de cada columna.")],
        mueve="La grilla gira, se estira y vuelve a girar sin cortes. Hoy salta cada vez que cambias de matriz.",
        demuestra=("Eckart–Young", "Cortar la SVD en k da la mejor aproximación de rango k. Hoy la lección lo afirma; aquí se demuestra."),
        rehace=[("Hu et al. (2021), LoRA", A + "2106.09685", "Entrena 10.000 veces menos parámetros en GPT-3, porque al cambio le basta un rango bajo.")],
        falla=("Componentes principales sin centrar", f"El primero «explica» el {num(N['pcaCrudo'], 2)} % y solo apunta al promedio. El de verdad está a {num(N['pcaAngulo'])}°."),
        problemas=["Da las formas de U, Σ y V para una tabla de 600 × 8.", "¿Cuántos parámetros entrena LoRA con rango 8 en una capa de 4.096 × 4.096?", "Demuestra Eckart–Young para k = 1 con la norma de Frobenius."],
    )
    yield dict(
        id="derivadas-y-gradientes", curso="ML 07", t="Derivadas y gradientes",
        corrige=[(6, "«Cero, estás en un mínimo»: también puede ser un máximo o un punto de silla."), "En «El fondo», el dibujo marca derivada 1,5 y el texto dice 0."],
        mueve="La secante se acerca a la tangente cuadro por cuadro mientras h baja de 20 a 0,1.",
        demuestra=("El gradiente es la dirección que más sube", "Sale de Cauchy–Schwarz. Y un grafo muestra por qué ir hacia atrás da todas las derivadas de una pasada."),
        rehace=[("Baydin et al. (2018)", A + "1502.05767", "Las diferencias finitas piden una evaluación por parámetro; el modo inverso, un costo fijo."), ("Dauphin et al. (2014)", A + "1406.2572", "Con muchas dimensiones abundan los puntos de silla, no los mínimos malos.")],
        falla=("Pisar un gradiente en vez de sumarlo", "Si un valor se usa dos veces, sus dos aportes se suman. Pisarlos da la mitad en x · x."),
        problemas=["Deriva a mano una cadena de tres pasos.", "Recorre hacia atrás un grafo donde un valor se usa dos veces.", "Deduce el mejor h: cerca de √ε hacia adelante y de ∛ε centrada."],
    )
    yield dict(
        id="descenso-de-gradiente", curso="ML 08", t="Descenso de gradiente", lista=True,
        corrige=[(3, "«El camino va directo»: con esa tasa el primer paso sale 32° desviado, y aguanta una tasa mayor."), "Con η = 0,3 el punto final se dibuja cerca de 0, y w vale −745.", "«Da 10 pasos» los muestra en medio segundo."],
        mueve="Ya está hecho en la muestra: los datos, el error y la ecuación avanzan con un solo reloj.",
        demuestra=("Dos teoremas", "Hasta qué tasa converge, y cuál es la mejor tasa fija. Cada línea de la demostración mueve la figura."),
        rehace=[("Cohen et al. (2021)", A + "2103.00065", "Al entrenar con todos los datos, la curvatura sube hasta rozar 2 ÷ η y se queda.")],
        falla=("Sumar los errores en vez de promediarlos", f"El gradiente crece {num(N['n'])} veces y el programa diverge."),
        problemas=["Hasta qué tasa converge una parábola.", "La mejor tasa en un valle, y cuántos pasos cuesta.", "Ordena la demostración, línea por línea."],
    )
    yield dict(
        id="entropia-y-perdidas", curso="ML 09", t="Entropía y pérdidas",
        corrige=[(7, "Llama «piso» a la línea base, que hay que superar. El piso de verdad es la entropía, y no se puede superar.")],
        mueve="El punto recorre la curva de la sorpresa de una zona a la otra, sin cortes.",
        demuestra=("Desigualdad de Gibbs", "La entropía cruzada nunca baja de la entropía, y la diferencia es la divergencia KL."),
        rehace=[("Guo et al. (2017)", A + "1706.04599", "Una red más profunda acierta más y queda peor calibrada. Se rehace su diagrama y se corrige con una temperatura.")],
        falla=("Softmax aplicado dos veces", f"Con 10 clases la pérdida no baja de {num(N['piso10'], 3)}, aunque el modelo acierte siempre."),
        problemas=[f"¿Cuánto debe dar la pérdida sin entrenar, con 7 clases? ({num(N['ln7'], 2)})", "Calcula la pérdida con un logit de 1.000 sin que dé infinito.", "Demuestra Gibbs a partir de ln x ≤ x − 1."],
    )
    yield dict(
        id="probabilidad-para-ml", curso="ML 10", t="Probabilidad para ML",
        corrige=["El pie dice «barras oscuras» y, en el tema oscuro, son las claras.", "«y = x² tiene covarianza 0» vale si x es simétrica alrededor de 0. Falta decirlo."],
        mueve="Las casillas de la tabla se apilan hasta formar la marginal, y se estiran hasta llenar la condicional.",
        demuestra=("Cuántos datos nuevos valen n datos parecidos", "n ÷ (1 + (n − 1)ρ). Después, la ley de los grandes números y el teorema del límite central."),
        rehace=[("Bickel et al. (1975)", "https://homepage.stat.uiowa.edu/~mbognar/1030/Bickel-Berkeley.pdf", f"En seis carreras de Berkeley entró el {num(N['berkH'], 1)} % de los hombres y el {num(N['berkM'], 1)} % de las mujeres. Con la misma mezcla de carreras: {num(N['berkHa'], 1)} % y {num(N['berkMa'], 1)} %.")],
        falla=("Contar filas del mismo usuario como si fueran independientes", f"Con ρ = 0,01, diez mil filas valen {num(N['ef01'])}."),
        problemas=["Saca la marginal y la condicional de la tabla de Berkeley.", "Ajusta las tasas a la misma mezcla de carreras.", "Demuestra la fórmula de las filas que valen."],
    )
    yield dict(
        id="maxima-verosimilitud", curso="ML 11", t="Máxima verosimilitud",
        corrige=[sin],
        mueve="La campana se desliza sobre los datos y la verosimilitud sube o baja con ella.",
        demuestra=("Maximizar la verosimilitud es minimizar la KL", "Con ruido normal sale el error cuadrático; con ruido de Laplace, el absoluto."),
        rehace=[("Kendall y Gal (2017)", A + "1703.04977", "La red aprende también cuánto duda en cada caso."), ("Seitzer et al. (2022)", A + "2203.09168", "Por qué a veces eso empeora el promedio, y cómo se arregla.")],
        falla=("Olvidar el log σ", f"Sin él, la pérdida baja siempre que σ crece. Con él, el mínimo queda en σ = {num(N['sigma'], 1)} mil USD."),
        problemas=["Di qué pérdida corresponde a conteos, a clases y a precios con colas largas.", "Estima σ con los residuos y dilo en dólares.", "Demuestra que la mediana minimiza el error absoluto."],
    )
    yield dict(
        id="bayes-y-modelos-generativos", curso="ML 12", t="Bayes y modelos generativos",
        corrige=[(5, "«Weight decay equivale a un prior gaussiano»: vale con SGD. Con Adam no es lo mismo, y por eso existe AdamW."), "Dice «1 caros» y se ven comillas de código sin dibujar."],
        mueve="El prior y los datos se multiplican punto por punto hasta formar el posterior.",
        demuestra=("Un prior gaussiano da ridge", "Y por qué con Adam el castigo deja de ser parejo."),
        rehace=[("Loshchilov y Hutter (2019)", A + "1711.05101", "AdamW separa el castigo del gradiente."), ("Ng y Jordan (2001)", "https://papers.nips.cc/paper/2001/hash/7b7a53e239400a13bd6be6c91c4f6c4e-Abstract.html", "El generativo aprende con menos datos y el discriminativo termina mejor. Hoy la lección dice «no lo medimos»: se mide.")],
        falla=("Castigar también el intercepto", f"Con λ = 0,1 la predicción promedio baja de {num(N['media'], 1)} a {num(N['baja01'], 1)} mil USD."),
        problemas=["Actualiza un prior Beta con doce casos nuevos.", "Convierte λ en el ancho del prior: τ² = σ² ÷ λ.", "Demuestra por qué Adam no castiga igual a todos los pesos."],
    )
    yield dict(
        id="sesgo-varianza", curso="ML 13", t="Sesgo y varianza",
        corrige=[(7, "Aquí «piso» es el ruido; en Entropía es la línea base. Cada idea recibe su propio nombre."), "Muestra 5.670.245 sin unidad.", "Se ven comillas de código sin dibujar."],
        mueve="Las doce curvas se ajustan a la vista: de una recta tiesa a una curva que persigue cada punto.",
        demuestra=("Por qué el error se parte en tres", "Sesgo² + varianza + ruido. El término cruzado vale cero, y se ve por qué."),
        rehace=[("Belkin et al. (2019)", A + "1812.11118", f"El doble descenso, con distritos de California: {num(N['dd20'])} con 20 parámetros, {num(N['ddPico'])} con 100 y {num(N['ddFin'])} con 4.000.")],
        falla=("Elegir el modelo con el test", f"El mejor de 50 modelos que aciertan 80 % parece acertar {num(N['mejor50'], 1)} %."),
        problemas=["Dos curvas de aprendizaje: di si faltan datos o flexibilidad.", f"¿Cuánto se infla el mejor de 10 y de 1.000 modelos? ({num(N['mejor10'], 1)} % y {num(N['mejor1000'], 1)} %)", "Demuestra que el término cruzado vale cero."],
    )
    yield dict(
        id="repaso-inferencia", curso="ML 14", t="Repaso · Inferencia",
        corrige=["En dos gráficos, las etiquetas quedan encima de las barras."],
        mueve="Cada muestra cae una por una y el histograma crece con ellas.",
        demuestra=("Qué promete un intervalo de 95 %", "Y cuánto pierde si las filas vienen en grupos: la varianza crece 1 + (m − 1)ρ veces."),
        rehace=[("Dietterich (1998)", "https://web.engr.oregonstate.edu/~tgd/publications/dietterich-approximate-statistical-tests-nc1998.pdf", "Cinco pruebas para comparar dos clasificadores, y cuáles ven diferencias que no existen."), ("Bouthillier et al. (2021)", A + "2103.03098", "Cuánto cambia un resultado solo por la semilla y la partición.")],
        falla=("Calcular el intervalo por fila cuando hay grupos", f"Con 50 grupos de 20 y ρ = 0,3, el intervalo «de 95 %» acierta {num(N['cubre3'])} %."),
        problemas=["Explica un intervalo sin decir «95 % de probabilidad».", f"Dos modelos en los mismos {num(N['test'])} distritos: el error estándar es {num(N['eePar'], 2)} pareado y {num(N['eeInd'], 2)} sin parear. ¿Cuál usas?", "Demuestra el factor 1 + (m − 1)ρ."],
    )
    yield dict(
        id="como-funciona-un-llm", curso="AI 03", t="Cómo funciona un LLM",
        corrige=[(1, "Con temperatura 0 «responde igual cada vez»: no hay garantía, y la API de Claude rechaza ese ajuste desde la versión 2026-10-21."), (9, "La ventana también incluye lo que el modelo escribe. Hoy la mayoría de los modelos de Claude llega a 1 millón de tokens."), "Quedó una frase de otra versión: «también inventa ingredientes».", "Dice 75 % donde los porcentajes de la figura suman 73 %."],
        mueve="Cada token que entra empuja a los demás en la ventana. Leer y escribir se ven a su ritmo real.",
        demuestra=("Qué hace la temperatura en los extremos", "Cerca de 0 gana siempre el mayor; al crecer, todos empatan. En el medio, la entropía solo sube."),
        rehace=[("Holtzman et al. (2020)", A + "1904.09751", "Elegir siempre lo más probable da texto repetido. Top-p corta la cola y lo evita.")],
        falla=("Dividir por T las probabilidades y no los logits", f"Al normalizar se cancela: el token más probable queda en {num(N['t1'])} % con cualquier T."),
        problemas=["Calcula cuántos tokens te quedan para la respuesta.", "Elige top-p para un clasificador y para un correo, y defiéndelo.", "Demuestra que la entropía sube con T."],
    )


if __name__ == "__main__":
    destino = AQUI / "lecciones.json"
    if len(sys.argv) == 3:
        N, F = calcula(*sys.argv[1:])
    else:
        viejo = json.loads(destino.read_text())
        N, F = viejo["numeros"], viejo["figuras"]
    lista = list(fichas(N))
    mueve = json.loads((AQUI / "movimiento.json").read_text())
    assert len(lista) == 15 and {f["id"] for f in lista} == set(F) == set(mueve["lecciones"])
    fondo = [c[0] for f in lista for c in f["corrige"] if isinstance(c, tuple)]
    assert sorted(fondo) == [1, 2, 3, 4, 5, 6, 7, 7, 8, 9], "los 9 errores de fondo tienen que estar todos"
    for f in lista:
        f["corrige"] = [dict(n=c[0], t=c[1]) if isinstance(c, tuple) else dict(t=c) for c in f["corrige"]]
        m = mueve["lecciones"][f["id"]]
        f["hoy"] = dict(salta=m["salta"], mueve=m["mueve"], quieto=m["quieto"], dice=hoy(m))
        for texto in [f["mueve"], f["demuestra"][1], f["falla"][1], *f["problemas"], *(r[2] for r in f["rehace"]), *(c["t"] for c in f["corrige"])]:
            for frase in re.split(r"(?<=[.?:]) ", texto):  # la regla de las lecciones: 20 palabras o menos
                assert len(frase.split()) <= 20, f"{f['id']}: frase larga: {frase}"
    crudo = json.dumps(dict(numeros=N, movimiento=dict(mueve["total"], dice=hoy(mueve["total"])), fichas=lista, figuras=F), ensure_ascii=False, separators=(",", ":"))
    destino.write_text(re.sub(r"(?<=\d) (?=%)|(?<=[nK]) (?=−)|(?<=−) (?=1)", "\u00a0", crudo) + "\n")  # lo que no se puede partir al final de la línea

    md = ["# Las 15 lecciones publicadas, una por una", "", "> Lo escribe `lab/nivel-doctorado/datos/lecciones.py`. No lo edites a mano: cambia ese archivo y vuelve a correrlo.", "",
          "- **Qué es:** lo que cada lección gana cuando suba de nivel. Es un plan: ninguna lección cambió.",
          "- **Los números** salen de datos reales o de un cálculo que se repite al construir la página.",
          "- **Los papers** se leyeron en el buscador. Hay que abrir cada uno antes de citarlo en la lección.",
          f"- **Las 14 de ML, hoy:** {hoy(mueve['total'])[0].lower()}{hoy(mueve['total'])[1:]}", ""]
    for f in lista:
        md += [f"## {f['curso']} · {f['t']}", "", "| | |", "|---|---|"]
        md += [f"| Corrige | {' '.join((f'**[Error {c['n']}]** ' if 'n' in c else '') + c['t'] for c in f['corrige'])} |"]
        md += [f"| Cómo se mueve hoy | {f['hoy']['dice']} |", f"| Cómo se va a mover | {f['mueve']} |", f"| Qué demuestra | **{f['demuestra'][0]}.** {f['demuestra'][1]} |"]
        md += [f"| Qué paper lee y rehace | {' '.join(f'[{a}]({u}): {t}' for a, u, t in f['rehace'])} |", f"| Falla que trae | **{f['falla'][0]}.** {f['falla'][1]} |"]
        md += [f"| Problemas | {' '.join(f'({i}) {p}' for i, p in enumerate(f['problemas'], 1))} |", ""]
    (DOCS / "lecciones.md").write_text("\n".join(md).rstrip() + "\n")
    print(f"{len(lista)} lecciones, {len(set(fondo))} errores de fondo, {destino.stat().st_size / 1024:.0f} KB")
