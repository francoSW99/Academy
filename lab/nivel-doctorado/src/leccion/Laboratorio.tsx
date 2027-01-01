import { type ReactNode, useState } from "react";
import programa from "../../datos/programa.json";
import guardadas from "../../datos/salidas.json";
import type { Distritos, Resumen } from "../nucleo/descenso";
import { leerNumero, num, sig } from "../nucleo/numeros";
import { usarBorrador } from "../piezas/borrador";
import { regimen } from "../figuras/FigLimite";

// ── Python en el navegador ──────────────────────────────────────────────────────────────────────────────────
type Py = {
  globals: { set: (n: string, v: unknown) => void };
  runPython: (c: string) => unknown;
  setStdout: (o: { batched: (s: string) => void }) => void;
  unpackArchive: (b: ArrayBuffer, f: string) => void;
};
let motor: Promise<Py> | null = null;

/** Baja Python y NumPy (unos 20 MB) solo cuando alguien toca «Correr». Se usa el mismo motor en toda la visita. */
export function python(d: Distritos): Promise<Py> {
  motor ??= (async () => {
    const abre = async (u: string) => {
      const r = await fetch(u);
      if (!r.ok) throw new Error(`${u}: ${r.status}`);
      const texto = atob((await r.json()).b64);
      const b = new Uint8Array(texto.length);
      for (let i = 0; i < texto.length; i++) b[i] = texto.charCodeAt(i);
      return b.buffer;
    };
    const base = new URL("./py/", location.href).href;
    const [estandar, numpy, m] = await Promise.all([abre(`${base}stdlib.json`), abre(`${base}numpy.json`), import(`${base}pyodide.mjs`)]);
    const py: Py = await m.loadPyodide({ indexURL: base, stdLibURL: URL.createObjectURL(new Blob([estandar], { type: "application/zip" })) });
    py.unpackArchive(numpy, "wheel");
    py.globals.set("_x", d.x);
    py.globals.set("_y", d.y);
    py.runPython("import importlib; importlib.invalidate_caches()\nimport numpy as np\n_xs, _ys = np.array(_x.to_py()), np.array(_y.to_py())\ndef distritos(): return _xs.copy(), _ys.copy()");
    return py;
  })();
  motor.catch(() => (motor = null));
  return motor;
}

// ── El código, con colores ──────────────────────────────────────────────────────────────────────────────────
function pinta(linea: string): ReactNode[] {
  return linea.split(/(#.*$|"[^"]*"|\b(?:import|as|for|in|print|range)\b|\b\d+(?:\.\d+)?\b)/).map((t, i) => {
    const clase = /^#/.test(t) ? "cod-c" : /^"/.test(t) ? "cod-s" : /^(import|as|for|in|print|range)$/.test(t) ? "cod-k" : /^\d/.test(t) ? "cod-n" : undefined;
    return clase ? <span key={i} className={clase}>{t}</span> : t;
  });
}

const QUE = ["Baja sin rebotar", "Zigzaguea y llega", "Se aleja"];
const cual = (f: number) => (Math.abs(f) >= 1 ? 2 : f < 0 ? 1 : 0);

/** Predecir con el teorema, correr Python de verdad y comparar. No hay que escribir código: se cambia un número. */
export function Laboratorio({ d, r }: { d: Distritos; r: Resumen }) {
  const [texto, setTexto] = usarBorrador("eta", "0.25");
  const [pasos, setPasos] = usarBorrador("pasos", "10");
  const [dice, setDice] = useState<number | null>(null);
  const [res, setRes] = useState<{ salida: string; de: string; eta: number; n: number } | null>(null);
  const [estado, setEstado] = useState<"" | "cargando" | "falla">("");
  const eta = leerNumero(texto);
  const n = leerNumero(pasos);
  const vale = eta !== null && eta > 0 && eta <= 10 && n !== null && Number.isInteger(n) && n >= 1 && n <= 500;
  const guardada = guardadas.corridas.find((c) => c.junta === "mean" && c.eta === eta && c.pasos === n);
  const teorema = (h: number, t: number) => r.w + (1 - h * r.lambda) ** t * (5 - r.w);
  const corre = async () => {
    if (!vale) return;
    setEstado("cargando");
    try {
      const py = await python(d);
      const sale: string[] = [];
      py.setStdout({ batched: (s) => sale.push(s) });
      const t0 = performance.now();
      py.runPython(programa.lineas.join("\n").replace("«eta»", String(eta)).replace("«pasos»", String(n)).replace("«junta»", "mean"));
      setRes({ salida: sale.join("\n"), de: `Python corrió en tu navegador en ${num(performance.now() - t0)} ms.`, eta: eta as number, n: n as number });
      setEstado("");
    } catch {
      setEstado("falla");
    }
  };
  const cambia = (f: () => void) => {
    f();
    setRes(null);
    setDice(null);
  };
  const real = res && cual(1 - res.eta * r.lambda);
  return (
    <div className="tarjeta glass-card">
      <p className="rotulo-coral">Predice y corre</p>
      <p style={{ marginTop: 6, maxWidth: "60ch", fontSize: 18.5, fontWeight: 500, lineHeight: 1.45 }}>Cambia η en el código. Antes de correrlo, di qué va a pasar.</p>
      <div className="lab">
        <div className="codigo">
          <div className="codigo-cabeza"><span>descenso.py</span><span>10 líneas, sin librerías de ML</span></div>
          <div className="codigo-lineas">
            {programa.lineas.map((l, i) => {
              const [antes, despues] = l.split(/«eta»|«pasos»/);
              const campo = l.includes("«eta»") ? <input aria-label="Tasa de aprendizaje η" inputMode="decimal" value={texto} onChange={(e) => cambia(() => setTexto(e.target.value))} /> : l.includes("«pasos»") ? <input aria-label="Cantidad de pasos" inputMode="numeric" value={pasos} onChange={(e) => cambia(() => setPasos(e.target.value))} /> : null;
              return <div key={i}><i>{i + 1}</i><span>{campo ? <>{pinta(antes)}{campo}{pinta(despues ?? "")}</> : pinta(l.replace("«junta»", "mean"))}</span></div>;
            })}
          </div>
          {res && (
            <div className="salida" aria-live="polite">
              {res.salida}
              <small>{res.de}</small>
            </div>
          )}
        </div>
        <div>
          <div className="opciones" style={{ marginTop: 0 }} role="group" aria-label="Tu predicción">
            {QUE.map((q, i) => (
              <button key={q} type="button" className="opcion" aria-pressed={dice === i} data-estado={res && dice === i ? (real === i ? "bien" : "mal") : undefined} style={dice === i && !res ? { borderColor: "var(--acento)" } : undefined} onClick={() => { setDice(i); setRes(null); }}>{q}</button>
            ))}
          </div>
          <div className="demo-pie">
            <button type="button" className="boton-luz" disabled={!vale || dice === null || estado === "cargando"} onClick={corre}>{estado === "cargando" ? "Cargando Python…" : "Correr Python"}</button>
            {guardada && <button type="button" className="pill" disabled={dice === null} onClick={() => setRes({ salida: guardada.salida, de: `Salida guardada de una corrida real (Python ${guardadas.python}, NumPy ${guardadas.numpy}).`, eta: guardada.eta, n: guardada.pasos })}>Ver la salida guardada</button>}
          </div>
          <p className="aviso" style={{ color: "var(--tenue)", fontSize: 14.5 }}>
            {!vale ? "Usa una η entre 0 y 10, y de 1 a 500 pasos." : estado === "falla" ? "Python no cargó en este navegador. Con η 0,05 · 0,2 · 0,25 · 0,3 y 10 pasos puedes ver la salida guardada." : dice === null ? "Elige primero qué crees que pasa." : "La primera vez baja unos 20 MB y tarda unos segundos."}
          </p>
          {res && (
            <div className={`aviso entra ${real === dice ? "bien" : "mal"}`} aria-live="polite">
              <b>{real === dice ? "Acertaste." : `No: ${QUE[real as number].toLowerCase()}.`}</b> El factor es 1 − {num(res.eta, 3, false)} · {num(r.lambda, 2)} = {num(1 - res.eta * r.lambda, 3)}. {regimen(1 - res.eta * r.lambda).que}
              <dl className="lecturas" style={{ marginTop: 8 }}>
                <div><dt>Según el teorema 1</dt><dd>w = {sig(teorema(res.eta, res.n), 4)}</dd></div>
                <div><dt>Según Python</dt><dd>{res.salida.replace(".", ",").replace("-", "−")}</dd></div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const PORQUE = [
  "Esa línea solo carga NumPy.",
  "Esa línea lee los distritos. Los datos son los mismos de antes.",
  "Esa línea centra el ingreso. Está bien: así b y w no se estorban.",
  "Con el ingreso centrado, el mejor b es el promedio del precio. Está bien.",
  "η = 0,05 está muy por debajo del límite de 0,277. La tasa no es el problema.",
  "Diez pasos bastan para llegar cerca. Está bien.",
  "El error se calcula bien: lo predicho menos lo real.",
  "",
  "El signo es correcto: se resta la pendiente.",
  "Esa línea solo imprime.",
];

/** Encontrar el error de otro: la habilidad que más se usa cuando el código lo escribe una máquina. */
export function Audita({ r }: { r: Resumen }) {
  const [toca, setToca] = useState<number | null>(null);
  const mala = programa.lineas.findIndex((l) => l.includes("«junta»"));
  const salida = guardadas.corridas.find((c) => c.junta === "sum");
  const bien = toca === mala;
  return (
    <div className="tarjeta glass-card">
      <p className="rotulo-coral">Audita</p>
      <p style={{ marginTop: 6, maxWidth: "60ch", fontSize: 18.5, fontWeight: 500, lineHeight: 1.45 }}>Este programa se ve igual, usa η = 0,05 y explota. Toca la línea culpable.</p>
      <div className="lab">
        <div className="codigo">
          <div className="codigo-cabeza"><span>descenso_2.py</span><span>salida real</span></div>
          <div className="codigo-lineas">
            {programa.lineas.map((l, i) => (
              <button key={i} type="button" data-estado={toca === i ? (bien ? "bien" : "mal") : undefined} onClick={() => setToca(i)}>
                <i>{i + 1}</i><span>{pinta(l.replace("«eta»", "0.05").replace("«pasos»", "10").replace("«junta»", "sum"))}</span>
              </button>
            ))}
          </div>
          <div className="salida">{salida?.salida}</div>
        </div>
        <div aria-live="polite">
          {toca === null ? (
            <p className="aviso" style={{ marginTop: 0, color: "var(--tenue)" }}>Pista: con η = 0,05 el teorema 1 promete llegar a 41,38. ¿Qué tendría que cambiar para que el límite quede bajo 0,05?</p>
          ) : bien ? (
            <div className="aviso bien entra" style={{ marginTop: 0 }}>
              <b>Esa es.</b> <code>np.sum</code> suma los {num(r.n)} distritos en vez de promediarlos.
              <dl className="lecturas" style={{ marginTop: 8 }}>
                <div><dt>La curvatura queda</dt><dd>{num(r.n)} veces más grande</dd></div>
                <div><dt>El límite de η baja a</dt><dd>{num(2 / (r.lambda * r.n), 7)}</dd></div>
                <div><dt>Con η = 0,05, el factor es</dt><dd>{num(1 - 0.05 * r.lambda * r.n)}</dd></div>
              </dl>
              <p style={{ marginTop: 10 }}>En la práctica pasa igual: si la pérdida suma en vez de promediar, cambiar el tamaño del lote te cambia la η sin avisar.</p>
            </div>
          ) : (
            <p className="aviso mal entra" key={toca} style={{ marginTop: 0 }}><b>No es la línea {toca + 1}.</b> {PORQUE[toca]}</p>
          )}
        </div>
      </div>
    </div>
  );
}
