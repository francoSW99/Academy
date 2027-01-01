# Prueba al revisor del taller: la solución pasa, y cada error típico recibe su propia pista.
#   python3 pruebas/taller.py
import base64, json, os, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "src", "leccion"))
sys.dont_write_bytecode = True
from revisor import revisa  # noqa: E402

# Los mismos distritos que ve la página, desempaquetados igual: 5 bytes por fila.
d = json.load(open(os.path.join(AQUI, "..", "datos", "california.json")))
v = np.frombuffer(base64.b64decode(d["b64"]), np.uint8).reshape(-1, 5).astype(np.int64) @ (256 ** np.arange(4, -1, -1))
x, y = (v // 524288) / 10000, (v % 524288) / 1000
assert len(x) == d["filas"] and abs(x.mean() - 3.870671) < 1e-5 and abs(y.mean() - 206.8558) < 1e-3
CASOS = [
    ("la solución", "def paso(x, y, w, b, eta):\n    r = b + w*x - y\n    return w - eta*2*np.mean(r*x), b - eta*2*np.mean(r)", True, "mínimo exacto"),
    ("con producto punto", "def paso(x, y, w, b, eta):\n    r = b + w*x - y\n    n = len(x)\n    return w - eta*2*(r @ x)/n, b - eta*2*r.sum()/n", True, "mínimo exacto"),
    ("sin tocar nada", "def paso(x, y, w, b, eta):\n    return w, b", False, "los mismos"),
    ("sube", "def paso(x, y, w, b, eta):\n    r = b + w*x - y\n    return w + eta*2*np.mean(r*x), b + eta*2*np.mean(r)", False, "subiendo"),
    ("suma", "def paso(x, y, w, b, eta):\n    r = b + w*x - y\n    return w - eta*2*np.sum(r*x), b - eta*2*np.sum(r)", False, "sumando"),
    ("sin el 2", "def paso(x, y, w, b, eta):\n    r = b + w*x - y\n    return w - eta*np.mean(r*x), b - eta*np.mean(r)", False, "falta el 2"),
    ("w antes que b", "def paso(x, y, w, b, eta):\n    w = w - eta*2*np.mean((b + w*x - y)*x)\n    b = b - eta*2*np.mean(b + w*x - y)\n    return w, b", False, "Cambiaste w"),
    ("b antes que w", "def paso(x, y, w, b, eta):\n    b = b - eta*2*np.mean(b + w*x - y)\n    w = w - eta*2*np.mean((b + w*x - y)*x)\n    return w, b", False, "Cambiaste b"),
    ("b quieto", "def paso(x, y, w, b, eta):\n    r = b + w*x - y\n    return w - eta*2*np.mean(r*x), b", False, "b no se mueve"),
    ("sin la x", "def paso(x, y, w, b, eta):\n    r = b + w*x - y\n    return w - eta*2*np.mean(r), b - eta*2*np.mean(r)", False, "multiplicar cada residuo"),
    ("con bucle", "def paso(x, y, w, b, eta):\n    s = 0\n    for i in range(len(x)):\n        s += 1\n    return w, b", False, "bucle"),
    ("bucle infinito", "while True: pass", False, "bucle"),
    ("sintaxis", "def paso(x, y, w, b, eta)\n    return w, b", False, "línea 1"),
    ("sin return", "def paso(x, y, w, b, eta):\n    r = b + w*x - y", False, "no devuelve nada"),
    ("devuelve arreglos", "def paso(x, y, w, b, eta):\n    r = b + w*x - y\n    return w - eta*2*r*x, b - eta*2*r", False, "promediar"),
    ("otro nombre", "def descenso(x, y, w, b, eta):\n    return w, b", False, "Falta la función"),
    ("ensucia los datos", "def paso(x, y, w, b, eta):\n    r = b + w*x - y\n    g, h = 2*np.mean(r*x), 2*np.mean(r)\n    x -= x.mean()\n    return w - eta*g, b - eta*h", False, "por dentro"),
    ("error al correr", "def paso(x, y, w, b, eta):\n    return w - eta*pendiente, b", False, "NameError"),
]
mal = 0
for nombre, codigo, pasa, dice in CASOS:
    r = json.loads(revisa(codigo, x.copy(), y.copy()))
    todas = all(p["ok"] for p in r["pruebas"])
    bien = todas == pasa and dice in r["pista"]
    mal += not bien
    print("bien" if bien else "MAL ", nombre, "·", r["pista"])
print(f"{len(CASOS) - mal} de {len(CASOS)}")
sys.exit(mal > 0)
