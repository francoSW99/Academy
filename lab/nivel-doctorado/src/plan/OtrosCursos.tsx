import { useState } from "react";
import ai from "../../datos/cobertura-ai.json";
import ds from "../../datos/cobertura-ds.json";
import { num } from "../nucleo/numeros";
import { type Cobertura, Mapa } from "./Mapa";
import { RONDAS_AI, RONDAS_DS } from "./textos";

const CURSOS = [
  {
    t: "AI Engineering", c: ai, rondas: RONDAS_AI,
    fuerte: "Agentes, RAG y seguridad. Cubre casi todo lo que nombran los avisos y los exámenes de AWS y Microsoft.",
    falta: "Casos de diseño resueltos, estadística de los evals, la interfaz de una app de IA, plataformas de nube y algoritmos explicados en voz alta.",
    aparte: "Agentes que usan el computador y protocolos entre agentes siguen optativos: casi ningún aviso los nombra.",
  },
  {
    t: "Data Science", c: ds, rondas: RONDAS_DS,
    fuerte: "Datos, SQL, comunicar y negocio. Todo lo que nombran los empleos ya tiene una lección esencial.",
    falta: "Experimentos que engañan, causalidad moderna, supervivencia, caso de producto y teoría estadística.",
    aparte: "Aún no tiene lecciones publicadas: estos cambios entran antes de escribir la primera.",
  },
];

/** AI Engineering y Data Science con la misma vara que ML: mapa, rondas y lecciones que se suman. */
export function OtrosCursos() {
  const [i, setI] = useState(0);
  const q = CURSOS[i];
  const n = q.c.numeros;
  return (
    <>
      <div className="segmentado" role="group" aria-label="Qué curso mirar" style={{ marginTop: 22 }}>
        {CURSOS.map((x, k) => <button key={x.t} type="button" aria-pressed={i === k} onClick={() => setI(k)}>{x.t}</button>)}
      </div>
      <dl className="datos" style={{ marginTop: 24 }}>
        <div><dt>temas cubiertos si terminas el temario de hoy</dt><dd>{n.c} <small>de {n.temas}</small></dd></div>
        <div><dt>lecciones nuevas: {n.nuevasTrabajo} para el trabajo y {n.nuevasDoctorado} de doctorado</dt><dd>{n.nuevas}</dd></div>
        <div><dt>lecciones del curso, con los repasos</dt><dd><small>{n.hoy} → </small>{n.plan}</dd></div>
      </dl>
      <ul className="puntos">
        <li><b>Lo fuerte:</b> {q.fuerte}</li>
        <li><b>Lo que falta:</b> {q.falta}</li>
        <li><b>Ojo:</b> {q.aparte}</li>
      </ul>
      <Mapa key={q.t} c={q.c as unknown as Cobertura} />
      <h3 className="sub">Las rondas de su entrevista</h3>
      <div className="apila tabla-caja ancha">
        <table>
          <thead><tr><th scope="col">Ronda</th><th scope="col">Qué te piden</th><th scope="col">Hoy</th><th scope="col">Con el plan</th></tr></thead>
          <tbody>{q.rondas.map((f) => <tr key={f.ronda}><td><b>{f.ronda}</b></td><td data-t="Piden">{f.piden}</td><td data-t="Hoy">{f.hoy}</td><td data-t="Con el plan">{f.plan}</td></tr>)}</tbody>
        </table>
      </div>
      <h3 className="sub">Lo que se suma</h3>
      <div className="modulos">
        {q.c.nuevas.map((m) => (
          <details key={m.m}>
            <summary><b>{m.m}</b><span>{num(m.l.length)} {m.l.length === 1 ? "lección" : "lecciones"}</span></summary>
            <ul>{m.l.map((l) => <li key={l.i}>{l.t}<span>{l.p === 1 ? "Para que te contraten" : "Para el nivel de doctorado"}</span></li>)}</ul>
          </details>
        ))}
      </div>
    </>
  );
}
