"""Empaqueta los 20.640 distritos de California (censo de 1990) para la lección de muestra.

Uso:  python3 preparar.py ruta/a/housing.csv
Fuente: housing.csv de https://github.com/ageron/data (carpeta housing).
Cada fila ocupa 5 bytes y no pierde ningún decimal: 18 bits de ingreso (×10.000) y 19 bits de precio (en USD).
"""
import base64, csv, json, sys
from pathlib import Path

filas = list(csv.DictReader(open(sys.argv[1])))
bytes_ = bytearray()
for f in filas:
    ingreso = round(float(f["median_income"]) * 10_000)
    precio = round(float(f["median_house_value"]))
    assert abs(ingreso / 10_000 - float(f["median_income"])) < 1e-9 and precio == float(f["median_house_value"])
    assert ingreso < 2**18 and precio < 2**19
    bytes_ += (ingreso * 2**19 + precio).to_bytes(5, "big")

salida = Path(__file__).parent / "california.json"
salida.write_text(json.dumps({"filas": len(filas), "b64": base64.b64encode(bytes_).decode()}))
print(len(filas), "distritos ·", round(salida.stat().st_size / 1024), "KB")
