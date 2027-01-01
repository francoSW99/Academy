# Potencia de un experimento A/B: la fórmula contra miles de experimentos simulados.
#   python3 datos/potencia.py            → datos/potencia.json (necesita NumPy; tarda unos segundos)
#
# Cada experimento crece de a 1.000 personas por grupo hasta 30.000 y se mira con una prueba z de dos proporciones al 5 %.
# «una» = qué parte sale significativa si se mira una sola vez, con esa cantidad de gente.
# «siempre» = qué parte ya salió significativa alguna vez si se mira cada 1.000 personas y se para en la primera.
import json, math, os
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
BASE, SALTO, VECES, EXPERIMENTOS = 0.10, 1000, 30, 20000
Z = 1.959963984540054
phi = lambda v: 0.5 * (1 + math.erf(v / math.sqrt(2)))


def potencia(p, q, n):
    m = (p + q) / 2
    a, b, d = math.sqrt(2 * m * (1 - m) / n), math.sqrt((p * (1 - p) + q * (1 - q)) / n), abs(q - p)
    return phi((d - Z * a) / b) + phi((-d - Z * a) / b)


def hace_falta(p, q, objetivo=0.8):
    a, b = 1, 10**7
    while a < b:
        c = (a + b) // 2
        a, b = (a, c) if potencia(p, q, c) >= objetivo else (c + 1, b)
    return a


azar = np.random.default_rng(2027)
salida = {"base": BASE, "salto": SALTO, "experimentos": EXPERIMENTOS, "casos": []}
n = SALTO * np.arange(1, VECES + 1)
for mejora in (0.02, 0.01, 0.005, 0.0):
    q = BASE + mejora
    a = np.cumsum(azar.binomial(SALTO, BASE, (EXPERIMENTOS, VECES)), axis=1) / n
    b = np.cumsum(azar.binomial(SALTO, q, (EXPERIMENTOS, VECES)), axis=1) / n
    m = (a + b) / 2
    sale = np.abs(b - a) > Z * np.sqrt(2 * m * (1 - m) / n)
    una = sale.mean(axis=0)
    siempre = np.maximum.accumulate(sale, axis=1).mean(axis=0)
    teoria = np.array([potencia(BASE, q, int(k)) for k in n])
    peor = np.abs(una - teoria).max()
    assert peor < 0.015, (mejora, peor)
    falta = hace_falta(BASE, q) if mejora else None
    regla = round(16 * ((BASE + q) / 2) * (1 - (BASE + q) / 2) / mejora**2) if mejora else None
    salida["casos"].append({"mejora": mejora, "falta": falta, "regla": regla, "una": [round(float(v), 4) for v in una], "siempre": [round(float(v), 4) for v in siempre]})
    print(f"mejora {100*mejora:.1f} puntos: hace falta {falta} por grupo (regla 16: {regla}); mayor distancia entre fórmula y simulación {peor:.4f}; mirando siempre termina en {siempre[-1]:.3f}")
json.dump(salida, open(os.path.join(AQUI, "potencia.json"), "w"), separators=(",", ":"))
