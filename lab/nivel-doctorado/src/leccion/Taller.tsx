import { type KeyboardEvent, useState } from "react";
import type { Distritos } from "../nucleo/descenso";
import { usarBorrador } from "../piezas/borrador";
import { python } from "./Laboratorio";
import revisor from "./revisor.py";

const PARTE = `def paso(x, y, w, b, eta):
    # la recta es b + w * x
    # x, y son arreglos
    return w, b
`;
const SOLUCION = `def paso(x, y, w, b, eta):
    r = b + w * x - y
    gw = 2 * np.mean(r * x)
    gb = 2 * np.mean(r)
    return w - eta * gw, b - eta * gb
`;
type Informe = { pruebas: { t: string; ok: boolean | null }[]; pista: string };

/** El taller para la entrevista: aquí sí se escribe. Las pruebas corren en el navegador y reconocen los errores típicos. */
export function Taller({ d }: { d: Distritos }) {
  const [codigo, setCodigo] = usarBorrador("taller", PARTE);
  const [estado, setEstado] = useState<"" | "cargando" | "falla">("");
  const [informe, setInforme] = useState<Informe | null>(null);
  const [resuelto, setResuelto] = useState(false);
  const revisa = async () => {
    setEstado("cargando");
    try {
      const py = await python(d);
      py.globals.set("_codigo", codigo);
      py.runPython(revisor);
      setInforme(JSON.parse(String(py.runPython("revisa(_codigo, *distritos())"))));
      setEstado("");
    } catch {
      setEstado("falla");
    }
  };
  // Tab escribe la sangría; Escape y después Tab sale del editor, para quien navega con teclado.
  const [suelta, setSuelta] = useState(false);
  const teclas = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Escape") return setSuelta(true);
    if (e.key !== "Tab" || e.shiftKey || suelta) return setSuelta(false);
    e.preventDefault();
    const { selectionStart: a, selectionEnd: b } = e.currentTarget;
    const campo = e.currentTarget;
    setCodigo(`${codigo.slice(0, a)}    ${codigo.slice(b)}`);
    requestAnimationFrame(() => campo.setSelectionRange(a + 4, a + 4));
  };
  const todas = informe?.pruebas.every((p) => p.ok);
  return (
    <div className="tarjeta glass-card" id="taller">
      <p className="rotulo-coral">Escríbelo, como en la entrevista</p>
      <p style={{ marginTop: 6, maxWidth: "60ch", fontSize: 18.5, fontWeight: 500, lineHeight: 1.45 }}>Completa <code>paso</code>: un paso de descenso sobre el error cuadrático medio, sin bucles.</p>
      <div className="lab">
        <div className="codigo">
          <div className="codigo-cabeza"><span>entrevista.py</span><span>NumPy ya está cargado como np</span></div>
          <textarea className="editor" aria-label="Tu código en Python" spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={9} value={resuelto ? SOLUCION : codigo} readOnly={resuelto} onChange={(e) => { setCodigo(e.target.value); setInforme(null); }} onKeyDown={teclas} />
        </div>
        <div>
          <div className="demo-pie" style={{ marginTop: 0 }}>
            <button type="button" className="boton-luz" disabled={estado === "cargando" || resuelto} onClick={revisa}>{estado === "cargando" ? "Cargando Python…" : "Probar mi código"}</button>
            <button type="button" className="pill" aria-pressed={resuelto} onClick={() => setResuelto((v) => !v)}>{resuelto ? "Volver a lo mío" : "Ver una solución"}</button>
            {codigo !== PARTE && !resuelto && <button type="button" className="pill" onClick={() => { setCodigo(PARTE); setInforme(null); }}>Empezar de nuevo</button>}
          </div>
          <div aria-live="polite">
            {estado === "falla" ? (
              <p className="aviso mal"><b>Python no cargó en este navegador.</b> Prueba en otro, o abre la solución.</p>
            ) : informe ? (
              <>
                <ul className="pruebas entra">
                  {informe.pruebas.map((p) => (
                    <li key={p.t} data-estado={p.ok === null ? undefined : p.ok ? "bien" : "mal"}>
                      <span>{p.ok === null ? "Sin revisar" : p.ok ? "Pasa" : "Falla"}</span>{p.t}
                    </li>
                  ))}
                </ul>
                {informe.pista && <p className={`aviso ${todas ? "bien" : "mal"}`}><b>{todas ? "Listo para la entrevista." : "Todavía no."}</b> {informe.pista}</p>}
              </>
            ) : (
              <p className="aviso" style={{ color: "var(--tenue)" }}>Son 6 pruebas. Si fallas una, te dicen qué confundiste. La primera vez baja unos 20 MB.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
