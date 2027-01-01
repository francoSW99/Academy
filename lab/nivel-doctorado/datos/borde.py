"""El borde de la estabilidad, en chico: entrena una red tanh con descenso de gradiente de lote completo
y mide en cada tramo la curvatura máxima de su pérdida (el mayor autovalor del hessiano).

Uso:  python3 borde.py ruta/a/housing.csv            → escribe borde.json (semilla 0) y resume 5 semillas
      python3 borde.py ruta/a/housing.csv --verificar → compara la curvatura con el hessiano completo

Réplica propia de la idea de Cohen et al. (ICLR 2021) con otros datos y otra red: 600 distritos de California
y una red de 8 → 32 → 32 → 1. No copia los experimentos del paper.
"""
import csv, json, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np
from scipy.sparse.linalg import LinearOperator, eigsh

COLUMNAS = ["longitude", "latitude", "housing_median_age", "total_rooms", "total_bedrooms", "population", "households", "median_income"]
ANCHO, DISTRITOS, PASOS, CADA = 32, 600, 3000, 25
TRAMO = 10  # la pérdida se guarda como mínimo y máximo de cada tramo: así no se esconde que sube y baja
TASAS = [0.05, 0.08, 0.15]
FORMA = [(8, ANCHO), (ANCHO,), (ANCHO, ANCHO), (ANCHO,), (ANCHO, 1), (1,)]
CORTES = np.cumsum([0] + [int(np.prod(f)) for f in FORMA])
P = int(CORTES[-1])


def datos(ruta):
    filas = list(csv.DictReader(open(ruta)))
    X = np.array([[float(f[c]) if f[c] else np.nan for c in COLUMNAS] for f in filas])
    y = np.array([float(f["median_house_value"]) for f in filas])
    X = np.where(np.isnan(X), np.nanmedian(X, 0), X)
    i = np.random.default_rng(42).choice(len(X), DISTRITOS, replace=False)
    X, y = X[i], y[i]
    return (X - X.mean(0)) / X.std(0), (y - y.mean()) / y.std()


def perdida_y_gradiente(t, X, y):
    W1, b1, W2, b2, W3, b3 = (t[CORTES[i] : CORTES[i + 1]].reshape(FORMA[i]) for i in range(6))
    z1 = np.tanh(X @ W1 + b1)
    z2 = np.tanh(z1 @ W2 + b2)
    error = (z2 @ W3 + b3)[:, 0] - y
    d3 = (2 / len(y)) * error[:, None]
    d2 = (d3 @ W3.T) * (1 - z2 * z2)
    d1 = (d2 @ W2.T) * (1 - z1 * z1)
    g = np.concatenate([a.ravel() for a in (X.T @ d1, d1.sum(0), z1.T @ d2, d2.sum(0), z2.T @ d3, d3.sum(0))])
    return float((error * error).mean()), g


def curvatura(t, X, y, inicio=None):
    """El mayor autovalor del hessiano, sin formarlo: Lanczos con productos H·v por diferencias centradas."""

    def hv(v):
        v = v.ravel()
        e = 1e-4 / max(np.linalg.norm(v), 1e-300)
        return (perdida_y_gradiente(t + e * v, X, y)[1] - perdida_y_gradiente(t - e * v, X, y)[1]) / (2 * e)

    a, V = eigsh(LinearOperator((P, P), matvec=hv, dtype=float), k=1, which="LA", v0=inicio, tol=1e-4)
    return float(a[0]), V[:, 0]


def entrena(args):
    ruta, tasa, semilla, pasos = args
    X, y = datos(ruta)
    r = np.random.default_rng(semilla)
    t = np.concatenate([(r.standard_normal(f) / np.sqrt(f[0])).ravel() if len(f) == 2 else np.zeros(f) for f in FORMA])
    perdidas, curvas, v = [], [], None
    for k in range(pasos + 1):
        L, g = perdida_y_gradiente(t, X, y)
        perdidas.append(L)
        if k % CADA == 0:
            s, v = curvatura(t, X, y, v)
            curvas.append(s)
        t = t - tasa * g
    return tasa, semilla, perdidas, curvas


def verificar(ruta):
    X, y = datos(ruta)
    r = np.random.default_rng(0)
    t = np.concatenate([(r.standard_normal(f) / np.sqrt(f[0])).ravel() if len(f) == 2 else np.zeros(f) for f in FORMA])
    for k in range(401):
        if k in (0, 400):
            e, H = 1e-5, np.empty((P, P))
            for i in range(P):
                d = np.zeros(P); d[i] = e
                H[i] = (perdida_y_gradiente(t + d, X, y)[1] - perdida_y_gradiente(t - d, X, y)[1]) / (2 * e)
            completo = np.linalg.eigvalsh((H + H.T) / 2)[-1]
            print(f"paso {k}: Lanczos {curvatura(t, X, y)[0]:.5f} · hessiano completo {completo:.5f}")
        # el gradiente, contra diferencias finitas de la pérdida
        if k == 0:
            L, g = perdida_y_gradiente(t, X, y)
            i = r.choice(P, 8, replace=False)
            fd = []
            for j in i:
                d = np.zeros(P); d[j] = 1e-6
                fd.append((perdida_y_gradiente(t + d, X, y)[0] - perdida_y_gradiente(t - d, X, y)[0]) / 2e-6)
            print("gradiente, mayor diferencia:", float(np.abs(g[i] - np.array(fd)).max()))
        t = t - 0.1 * perdida_y_gradiente(t, X, y)[1]


if __name__ == "__main__":
    ruta = sys.argv[1]
    if "--verificar" in sys.argv:
        verificar(ruta)
        sys.exit()
    with ProcessPoolExecutor() as grupo:
        todo = list(grupo.map(entrena, [(ruta, tasa, s, PASOS) for s in range(5) for tasa in TASAS]))
    corridas = [
        {
            "tasa": tasa,
            "curvatura": [round(c, 2) for c in curvas],
            "min": [round(min(perdidas[i : i + TRAMO]), 4) for i in range(0, PASOS, TRAMO)],
            "max": [round(max(perdidas[i : i + TRAMO]), 4) for i in range(0, PASOS, TRAMO)],
            "sube": int(sum(b > a for a, b in zip(perdidas, perdidas[1:]))),
        }
        for tasa, semilla, perdidas, curvas in todo
        if semilla == 0
    ]
    resumen = []
    for tasa in TASAS:
        razones, llegadas = [], []
        for t2, s, _, curvas in todo:
            if t2 == tasa:
                razones.append(float(np.mean(curvas[-20:])) * tasa / 2)  # los últimos 500 pasos
                llegadas.append(next((i * CADA for i, c in enumerate(curvas) if c >= 2 / tasa), None))
        resumen.append({"tasa": tasa, "razones": [round(r, 3) for r in razones], "llega": llegadas})
        print("η", tasa, "· 2/η", 2 / tasa, "· curvatura media final ÷ (2/η), 5 semillas:", [round(r, 3) for r in razones], "· llega en el paso", llegadas)
    salida = Path(__file__).parent / "borde.json"
    salida.write_text(json.dumps({"parametros": P, "distritos": DISTRITOS, "pasos": PASOS, "cada": CADA, "tramo": TRAMO, "corridas": corridas, "semillas": resumen}))
    print(salida.name, round(salida.stat().st_size / 1024), "KB")
