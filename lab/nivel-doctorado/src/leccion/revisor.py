# Revisa el ejercicio «un paso de descenso». Corre en el navegador (Pyodide) y también en pruebas/taller.py.
# Dice qué prueba falla y, si reconoce un error típico, cuál es.
import ast
import json

import numpy as np

BUCLES = (ast.For, ast.While, ast.AsyncFor, ast.ListComp, ast.GeneratorExp, ast.SetComp, ast.DictComp)


def revisa(codigo, x, y):
    pruebas = [
        "Tu código corre y devuelve dos números",
        "No usa bucles de Python",
        "w baja por su pendiente",
        "b baja por la suya",
        "No cambia los datos que recibe",
        "En los distritos de California llega al mínimo",
    ]
    ok = [None] * len(pruebas)

    def fin(pista=""):
        return json.dumps({"pruebas": [{"t": t, "ok": o} for t, o in zip(pruebas, ok)], "pista": pista})

    try:
        arbol = ast.parse(codigo)
    except SyntaxError as e:
        ok[0] = False
        return fin(f"Python no entiende la línea {e.lineno}. Revisa paréntesis, comas y sangría.")
    # Se mira antes de correr: un bucle infinito dejaría la página pegada.
    ok[1] = not any(isinstance(n, BUCLES) for n in ast.walk(arbol))
    if not ok[1]:
        return fin("Con 20.640 filas, un bucle de Python es cientos de veces más lento. Opera el arreglo completo: np.mean(r * x).")
    entorno = {"np": np}
    azar = np.random.default_rng(7)
    a = azar.normal(size=40)
    c = 3 * a + 1 + azar.normal(size=40)
    a0, c0 = a.copy(), c.copy()
    w, b, eta = 0.5, -1.0, 0.1
    try:
        exec(compile(arbol, "tu código", "exec"), entorno)
        if "paso" not in entorno:
            ok[0] = False
            return fin("Falta la función paso(x, y, w, b, eta). No le cambies el nombre.")
        sale = entorno["paso"](a, c, w, b, eta)
        wn, bn = (float(v) for v in sale)
    except TypeError as e:
        ok[0] = False
        nada = "NoneType" in str(e)
        return fin("Tu función no devuelve nada. Termina con return w, b." if nada else "Devuelve dos números sueltos, w y b. Si uno sale como arreglo, te faltó promediar.")
    except Exception as e:
        ok[0] = False
        return fin(f"Python se detuvo: {type(e).__name__}: {e}")
    ok[0] = True
    r = b + w * a0 - c0
    gw, gb = 2 * np.mean(r * a0), 2 * np.mean(r)
    es = lambda v, esperado: bool(abs(v - esperado) <= 1e-9 * max(1.0, abs(esperado)))
    ok[2], ok[3] = es(wn, w - eta * gw), es(bn, b - eta * gb)
    ok[4] = bool(np.array_equal(a, a0) and np.array_equal(c, c0))
    n = len(a0)
    if not (ok[2] and ok[3]):
        if es(wn, w) and es(bn, b):
            return fin("Devuelves los mismos w y b que entraron. Falta calcular las pendientes y restarlas.")
        if es(wn, w + eta * gw) or es(bn, b + eta * gb):
            return fin("Estás subiendo la cuesta: la pendiente apunta hacia donde el error crece. Se resta.")
        if es(wn, w - eta * gw * n) or es(bn, b - eta * gb * n):
            return fin("Estás sumando en vez de promediar. Es el error del programa de arriba: con más filas, η crece sin avisar.")
        if es(wn, w - eta * gw / 2) or es(bn, b - eta * gb / 2):
            return fin("Te falta el 2 que sale de derivar el cuadrado.")
        if ok[2] and es(bn, b - eta * 2 * np.mean(b + wn * a0 - c0)):
            return fin("Cambiaste w antes de calcular la pendiente de b. Las dos pendientes se miden en la misma recta.")
        if ok[3] and es(wn, w - eta * 2 * np.mean((bn + w * a0 - c0) * a0)):
            return fin("Cambiaste b antes de calcular la pendiente de w. Las dos pendientes se miden en la misma recta.")
        if ok[2] and es(bn, b):
            return fin("w está bien, pero b no se mueve. Su pendiente es 2 por el promedio de los residuos.")
        if es(wn, w - eta * 2 * np.mean(r)):
            return fin("A la pendiente de w le falta multiplicar cada residuo por su x.")
        return fin("Calcula primero los residuos r = b + w * x - y. La pendiente de w es 2 por el promedio de r * x; la de b, 2 por el promedio de r.")
    if not ok[4]:
        return fin("Cambiaste x o y por dentro. Quien llame a tu función se quedaría con datos distintos: trabaja con variables nuevas.")
    z = x - x.mean()
    w, b = 5.0, 0.0
    for _ in range(200):
        w, b = entorno["paso"](z, y, w, b, 0.05)
    ok[5] = bool(abs(w - np.mean(z * y) / np.mean(z * z)) < 1e-6 and abs(b - y.mean()) < 1e-6)
    coma = lambda v: f"{v:.2f}".replace(".", ",")
    return fin(f"En 200 pasos llega a w = {coma(w)} y b = {coma(b)}, el mínimo exacto." if ok[5] else "")
