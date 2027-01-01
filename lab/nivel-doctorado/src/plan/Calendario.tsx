import cobertura from "../../datos/cobertura.json";
import { num } from "../nucleo/numeros";

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const FIN = "2027-12-31";
const partes = (iso: string) => iso.split("-").map(Number);
/** En qué parte del año cae un día: 0 es el 1 de enero y 1, el 31 de diciembre. */
const lugar = (iso: string, fin = 0) => {
  const [a, m, d] = partes(iso);
  return (Date.UTC(a, m - 1, d) - Date.UTC(a, 0, 1)) / 864e5 / 365 + fin / 365;
};
const corta = (iso: string) => `${partes(iso)[2]} ${MESES[partes(iso)[1] - 1]}`;

type Fila = { t: string; a: string; b: string; con: string; detalle: string; lleno: number | null; tono?: "vivo" | "meta" };

const FILAS: Fila[] = [
  ...cobertura.calendario.map((e) => ({ t: e.t, a: e.a, b: e.b, con: e.con, detalle: `${num(e.n)} lecciones`, lleno: e.h / e.n })),
  { t: "Tu sistema, en vivo", a: cobertura.vivo, b: FIN, con: "Casi cinco meses funcionando con datos reales", detalle: "El pronóstico solar", lleno: null, tono: "vivo" },
  { t: "Postulas", a: cobertura.postular, b: FIN, con: "Entrevistas mientras tu sistema sigue corriendo", detalle: "Y más simulacros", lleno: null, tono: "meta" },
];

/** El año en barras: cuándo se estudia cada etapa de la salida de Industria y cuándo se postula. */
export function Calendario() {
  return (
    <div className="calendario">
      <div className="calendario-meses" aria-hidden="true">{MESES.map((m) => <span key={m}>{m[0]}<i>{m.slice(1)}</i></span>)}</div>
      <ol>
        {FILAS.map((f) => (
          <li key={f.t}>
            <div className="calendario-que"><b>{f.t}</b><span>{f.detalle} · {corta(f.a)} a {corta(f.b)}</span></div>
            <div className="calendario-pista" aria-hidden="true">
              <i data-tono={f.tono} style={{ left: `${100 * lugar(f.a)}%`, width: `${100 * (lugar(f.b, 1) - lugar(f.a))}%`, "--lleno": `${100 * (f.lleno ?? 1)}%` } as React.CSSProperties} />
            </div>
            <p>{f.con}</p>
          </li>
        ))}
      </ol>
      <ul className="leyenda" aria-label="Cómo leer las barras">
        <li><i className="calendario-muestra" data-n="1" />lecciones ya publicadas</li>
        <li><i className="calendario-muestra" />por escribir</li>
      </ul>
    </div>
  );
}
