import { useState } from "react";
import cobertura from "../../datos/cobertura.json";
import { num } from "../nucleo/numeros";

type Tema = { t: string; e: string; h: number; p: string; q: string[]; d: string[]; a: string };
type Area = { t: string; temas: Tema[] };
/** Lo que escribe cualquiera de los tres programas de cobertura (datos/cobertura*.py). */
export type Cobertura = {
  areas: Area[];
  nuevas: { m: string; l: { i: string; t: string; p: number }[] }[];
  puentes: Record<string, { t: string; d: string; c?: string }>;
  suben: Record<string, string>;
  amplian: Record<string, string>;
};
const ML = cobertura as unknown as Cobertura;

const VISTAS = ["Ya publicado", "Tu temario", "Con el plan"] as const;
const LLENA: Record<string, number> = { c: 2, m: 1, f: 0 };
/** Cuánto se llena la casilla de un tema en cada vista: 0 vacía, 1 a la mitad, 2 completa. */
const nivel = (t: Tema, v: number) => (v === 2 ? 2 : v === 1 || t.h ? LLENA[t.e] : 0);
export const ESTADO: Record<string, string> = { c: "Cubierto", m: "A medias", f: "Falta" };
export const CURSO: Record<string, string> = { ml: "ML", ds: "Data Science", ai: "AI Engineering" };

function arreglo(c: Cobertura, a: string): string {
  const i = a.slice(1);
  if (a[0] === "+") return `Lección nueva: ${c.nuevas.flatMap((m) => m.l).find((l) => l.i === i)?.t}`;
  if (a[0] === "↺") return `${c.puentes[i].t}, con enlace a ${CURSO[c.puentes[i].c ?? "ai"]}`;
  if (a[0] === "!") return `Pasa de optativa a esencial: ${c.suben[i]}`;
  return `Se amplía: ${c.amplian[i]}`;
}
const donde = (t: Tema) =>
  t.d.map((x) => {
    const [curso, titulo, optativa] = x.split("|");
    return `${titulo} (${CURSO[curso]}${optativa === "1" ? ", optativa" : ""})`;
  });
const cuenta = (lista: Tema[], v: number) => lista.filter((t) => nivel(t, v) === 2).length;
export const estadoDe = (tema: string) => ML.areas.flatMap((a) => a.temas).find((t) => t.t === tema)?.e ?? "f";

const PIDE = [["T", "Lo que pide el trabajo"], ["E", "Lo que preguntan en entrevistas"], ["D", "Lo que exige un doctorado"]] as const;

/** Los temas de un curso, uno por casilla. La forma dice el estado; el color solo lo repite. */
export function Mapa({ c = ML, inicial = 1 }: { c?: Cobertura; inicial?: number }) {
  const { areas } = c;
  const todos = areas.flatMap((a) => a.temas);
  const [v, setV] = useState(inicial);
  const [abierta, setAbierta] = useState<string | null>(null);
  return (
    <div className="mapa">
      <div className="mapa-cabeza">
        <div className="segmentado" role="group" aria-label="Qué versión del curso mostrar">
          {VISTAS.map((t, i) => <button key={t} type="button" aria-pressed={v === i} onClick={() => setV(i)}>{t}</button>)}
        </div>
        <p className="mapa-total" aria-live="polite"><b>{cuenta(todos, v)}</b> de {todos.length} temas cubiertos</p>
      </div>
      <dl className="lecturas tres">
        {PIDE.map(([k, t]) => {
          const lista = todos.filter((x) => x.p.includes(k));
          return <div key={k}><dt>{t}</dt><dd>{cuenta(lista, v)} de {lista.length}</dd></div>;
        })}
      </dl>
      <ul className="mapa-areas">
        {areas.map((a) => {
          const ve = abierta === a.t;
          return (
            <li key={a.t}>
              <button type="button" className="mapa-area" aria-expanded={ve} onClick={() => setAbierta(ve ? null : a.t)}>
                <span className="mapa-nombre">{a.t}</span>
                <span className="mapa-casillas" aria-hidden="true">
                  {a.temas.map((t, i) => <i key={t.t} data-n={nivel(t, v)} data-nuevo={v === 2 && t.e !== "c" ? "" : undefined} style={{ "--i": i } as React.CSSProperties} />)}
                </span>
                <span className="mapa-cuenta">{cuenta(a.temas, v)} de {a.temas.length}</span>
              </button>
              {ve && (
                <ul className="mapa-temas entra">
                  {a.temas.map((t) => (
                    <li key={t.t}>
                      <span className="estado" data-e={t.e}>{ESTADO[t.e]}</span>
                      <div>
                        <b>{t.t}</b>
                        {t.d.length > 0 && <p>{donde(t).join(" · ")}</p>}
                        {t.a && <p className="arreglo">{arreglo(c, t.a)}</p>}
                        <p className="pide">{t.q[0] === "Criterio propio" ? "Lo agrego yo: se usa en la práctica, pero ninguna fuente lo nombra" : `Lo piden: ${t.q.join(", ")}`}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <ul className="leyenda" aria-label="Cómo leer las casillas">
        <li><i className="casilla" data-n="2" />cubierto</li>
        <li><i className="casilla" data-n="1" />a medias: optativo o de paso</li>
        <li><i className="casilla" data-n="0" />{v === 0 ? "sin publicar" : "falta"}</li>
        {v === 2 && <li><i className="casilla" data-n="2" data-nuevo="" />lo suma el plan</li>}
      </ul>
    </div>
  );
}

const AVISOS: [string, number, string, boolean][] = [
  ["Python", 76, "Python: para qué sirve y qué le pides a la IA", false],
  ["Machine learning", 70, "Validación cruzada, fuga y baseline", false],
  ["PyTorch", 44, "PyTorch: entender el bucle completo", false],
  ["Modelos de lenguaje", 26, "Servir un LLM: KV cache y lotes", false],
  ["TensorFlow", 25, "TensorFlow y JAX: leerlos y traducirlos", false],
  ["SQL", 18, "SQL avanzado", false],
  ["MLOps", 17, "CI/CD y reentrenamiento automático", false],
  ["Kubernetes", 8, "Kubernetes y autoescalado", true],
  ["Docker", 7, "Docker y APIs", true],
];

/** Lo que nombran los avisos de empleo, con el estado de Academy al lado. */
export function Avisos() {
  return (
    <table className="barras">
      <caption className="oculto-visual">Qué nombran 648 avisos de ML engineer y cómo está cada cosa en tu temario</caption>
      <thead><tr><th scope="col">Lo que nombran</th><th scope="col">De cada 100 avisos</th><th scope="col">En tu temario</th></tr></thead>
      <tbody>
        {AVISOS.map(([t, v, tema, deseable]) => {
          const e = estadoDe(tema);
          return (
            <tr key={t}>
              <th scope="row">{t}{deseable && <small> deseable</small>}</th>
              <td><span className="barra" style={{ "--v": `${v}%` } as React.CSSProperties}><i data-suave={deseable ? "" : undefined} /><span>{num(v)}</span></span></td>
              <td><span className="estado" data-e={e}>{ESTADO[e]}</span></td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
