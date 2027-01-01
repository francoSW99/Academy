"""Corre de verdad el programa del laboratorio y guarda lo que imprime.

La página muestra estas salidas sin cargar Python. Si corres el programa en la página, debe salir lo mismo.
Uso: python datos/salidas.py   (necesita numpy)
"""
import base64, contextlib, io, json, platform
from pathlib import Path

import numpy as np

aqui = Path(__file__).parent


def distritos():
    """Los 20.640 distritos, desde el mismo archivo que usa la página (ver preparar.py)."""
    d = json.loads((aqui / "california.json").read_text())
    f = np.frombuffer(base64.b64decode(d["b64"]), np.uint8).reshape(-1, 5).astype(np.int64)
    v = f @ (256 ** np.arange(4, -1, -1, dtype=np.int64))
    return (v >> 19) / 10000, (v & (2**19 - 1)) / 1000


def corre(**cambios):
    texto = "\n".join(json.loads((aqui / "programa.json").read_text())["lineas"])
    for clave, valor in cambios.items():
        texto = texto.replace(f"«{clave}»", str(valor))
    salida = io.StringIO()
    with contextlib.redirect_stdout(salida):
        exec(texto, {"distritos": distritos})
    return salida.getvalue().strip()


if __name__ == "__main__":
    casos = [dict(eta=e, pasos=10, junta="mean") for e in (0.05, 0.2, 0.25, 0.3)] + [dict(eta=0.05, pasos=10, junta="sum")]
    hechos = [{**c, "salida": corre(**c)} for c in casos]
    sello = {"python": platform.python_version(), "numpy": np.__version__}
    (aqui / "salidas.json").write_text(json.dumps({**sello, "corridas": hechos}, ensure_ascii=False, indent=1) + "\n")
    for h in hechos:
        print(h)
