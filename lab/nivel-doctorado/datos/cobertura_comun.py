# Lo que comparten las mediciones de AI Engineering y Data Science: leer el temario, comprobar cada fila y escribir los archivos.
# Las reglas son las mismas de cobertura.py (la de ML). Un repaso puede apuntar a una lección nueva del plan de ML: «ml+/id».
import json, os, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, "..", "..", ".."))
sys.path.insert(0, os.path.join(RAIZ, "temario"))
sys.dont_write_bytecode = True
from estructura import ML, DS  # noqa: E402
from estructura_ai import AI  # noqa: E402


def indice(bloques):
    return {l[0]: (l[1], l[2], m[0], l[4] if len(l) > 4 else "") for b in bloques for m in b[1] for l in m[2] if l[0] != "→"}


TEMARIO = {"ml": indice(ML), "ds": indice(DS), "ai": indice(AI)}
PLAN_ML = {l["i"]: (l["t"], 1, m["m"], "plan") for m in json.load(open(os.path.join(AQUI, "cobertura.json")))["nuevas"] for l in m["l"]}
ESTADO = {"c": "✅ Cubierto", "m": "◐ A medias", "f": "✗ Falta"}


def leccion(ref):
    curso, i = ref.split("/")
    lista = PLAN_ML if curso == "ml+" else TEMARIO[curso]
    assert i in lista, f"la lección no existe: {ref}"
    return lista[i]


def medir(curso, sigla, quien_es, archivo, fuentes, nuevas, puentes, areas, publicadas, nota):
    nueva = {i: (t, p) for ls in nuevas.values() for i, (t, p) in ls.items()}
    assert not set(nueva) & set(TEMARIO[curso]), "una lección nueva ya existe"
    temas, usadas = [], set()
    for area, filas in areas:
        for tema, quien, donde, estado, arreglo in filas:
            q, refs, tipo, i = quien.split(), donde.split(), arreglo[:1], arreglo[1:]
            assert q and set(q) <= set(fuentes), f"{tema}: fuente {q}"
            for x in refs:
                leccion(x)
            assert estado in ("c", "m", "f"), tema
            assert (estado == "c") == (arreglo == ""), f"{tema}: un tema cubierto no lleva arreglo, y uno sin cubrir sí"
            assert (estado == "f") == (not refs), f"{tema}: solo si falta no tiene lección"
            if estado == "c":
                assert any(x.startswith(curso + "/") and leccion(x)[1] for x in refs) or all(leccion(x)[1] for x in refs), f"{tema}: cubierto solo por optativas"
            if tipo == "+":
                assert i in nueva, f"{tema}: lección nueva {i}"
                usadas.add(i)
            elif tipo == "↺":
                leccion(puentes[i][1])
                usadas.add(i)
            elif tipo == "!":
                assert leccion(i)[1] == 0 and i.startswith(curso + "/"), f"{tema}: {i} ya es esencial"
            elif tipo:
                assert tipo == ">" and leccion(i), f"{tema}: {arreglo}"
            temas.append((area, tema, q, refs, estado, arreglo))
    assert usadas == set(nueva) | set(puentes), f"no cierran ningún tema: {(set(nueva) | set(puentes)) - usadas}"
    assert len({t[1] for t in temas}) == len(temas), "temas repetidos"

    de = lambda signo: sorted({t[5][1:] for t in temas if t[5][:1] == signo})
    suben, amplian = de("!"), de(">")
    cuenta = {e: sum(t[4] == e for t in temas) for e in "cmf"}
    lecciones = [l for l in TEMARIO[curso].values() if l[3] != "requisito"]
    prioridad = {p: sum(v[1] == p for v in nueva.values()) for p in (1, 2)}
    publicada = lambda t: bool(t[3]) and t[3][0] in publicadas
    pide = lambda q: "".join(k for k in "TED" if any(fuentes[x][1] == k for x in q))
    numeros = {"temas": len(temas), **cuenta, "nuevas": len(nueva), "nuevasTrabajo": prioridad[1], "nuevasDoctorado": prioridad[2],
               "puentes": len(puentes), "suben": len(suben), "amplian": len(amplian), "publicadas": len(publicadas),
               "hoy": len(lecciones), "plan": len(lecciones) + len(nueva) + len(puentes)}
    salida = {
        "numeros": numeros,
        "areas": [{"t": a, "temas": [
            {"t": t[1], "e": t[4], "h": int(publicada(t)), "p": pide(t[2]), "q": [fuentes[q][0] for q in t[2]],
             "d": [f"{r.split('/')[0]}|{leccion(r)[0]}|{0 if leccion(r)[1] else 1}" for r in t[3]], "a": t[5]} for t in temas if t[0] == a]} for a, _ in areas],
        "nuevas": [{"m": m, "l": [{"i": i, "t": t, "p": p, "n": sum(x[5] == "+" + i for x in temas)} for i, (t, p) in ls.items()]} for m, ls in nuevas.items()],
        "puentes": {i: {"t": t, "d": leccion(r)[0], "c": r.split("/")[0].rstrip("+")} for i, (t, r) in puentes.items()},
        "suben": {s: leccion(s)[0] for s in suben}, "amplian": {s: leccion(s)[0] for s in amplian},
    }
    json.dump(salida, open(os.path.join(AQUI, archivo + ".json"), "w"), ensure_ascii=False, separators=(",", ":"))

    def nombre(r):
        return f"{r.split('/')[0].upper()}: {leccion(r)[0]}" + ("" if leccion(r)[1] else " (optativa)")

    def arreglo_es(a):
        i = a[1:]
        if a[:1] == "+":
            return f"Lección nueva: «{nueva[i][0]}»"
        if a[:1] == "↺":
            return puentes[i][0]
        return f"{'Pasa a esencial' if a[:1] == '!' else 'Se amplía'}: «{leccion(i)[0]}»" if a else "—"

    L = [f"# Cobertura: lo que necesita un {quien_es}, y dónde lo enseña Academy", "",
         f"> Generado por `lab/nivel-doctorado/datos/{archivo.replace('-', '_')}.py`. No se edita a mano.", ">", f"> {nota}", "",
         f"**{len(temas)} temas:** {cuenta['c']} cubiertos, {cuenta['m']} a medias y {cuenta['f']} que faltan.", "",
         "- **Cubierto:** una lección esencial lo nombra o lo contiene.",
         "- **A medias:** es optativo, está de paso, o vive en otro curso sin un puente.",
         "- **Falta:** ninguna lección lo nombra.", "",
         f"**El arreglo:** {len(nueva)} lecciones nuevas ({prioridad[1]} para que te contraten y {prioridad[2]} para el nivel de doctorado), "
         f"{len(puentes)} repasos con puente, {len(suben)} optativas que pasan a esenciales y {len(amplian)} que se amplían.", ""]
    for a, _ in areas:
        fs = [t for t in temas if t[0] == a]
        L += [f"## {a}", "", f"{sum(t[4] == 'c' for t in fs)} de {len(fs)} cubiertos.", "", "| Tema | Quién lo pide | Estado | Dónde está | Arreglo |", "|---|---|---|---|---|"]
        L += [f"| {t[1]} | {', '.join(fuentes[q][0] for q in t[2])} | {ESTADO[t[4]]} | {'; '.join(map(nombre, t[3])) or '—'} | {arreglo_es(t[5])} |" for t in fs] + [""]
    L += ["## Lecciones nuevas", "", "| Módulo | Lección | Para qué |", "|---|---|---|"]
    L += [f"| {m} | {t} | {['', 'Que te contraten', 'Doctorado'][p]} |" for m, ls in nuevas.items() for t, p in ls.values()]
    L += ["", "## Fuentes", "", "«Buscador» quiere decir que solo se leyó lo que devolvió la búsqueda: hay que abrir el original antes de citarlo en una lección.", ""]
    L += [f"- **{n}.** {c}. {u + ' ' if u else ''}(Leída en: {como}.)" for n, _, c, u, como in fuentes.values()]
    open(os.path.join(RAIZ, "docs", "nivel-doctorado", archivo + ".md"), "w").write("\n".join(L) + "\n")
    print(sigla, numeros)
    for a, _ in areas:
        print(f"  {a:32}", {e: sum(t[4] == e for t in temas if t[0] == a) for e in "cmf"})
    for k, v in {"T": "trabajo", "E": "entrevista", "D": "doctorado"}.items():
        fs = [t for t in temas if k in pide(t[2])]
        print("  ", v, len(fs), {e: sum(t[4] == e for t in fs) for e in "cmf"})
