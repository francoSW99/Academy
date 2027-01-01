import { useMemo, useState } from "react";
import ai from "../../datos/cobertura-ai.json";
import ds from "../../datos/cobertura-ds.json";
import ml from "../../datos/cobertura.json";
import { Curvas } from "../figuras/FigValle";
import { camino2, type Par, pasosHasta, type Resumen, valle } from "../nucleo/descenso";
import { fase, mezcla, trazo } from "../nucleo/escalas";
import { num } from "../nucleo/numeros";
import { Grafico, Punto } from "../piezas/Grafico";
import { Transporte, usarPelicula } from "../piezas/pelicula";
import { CURSO, Mapa } from "../plan/Mapa";
import { TuDia } from "../plan/TuDia";

export const SECCIONES_APP = [
  { id: "inicio-nuevo", t: "El Inicio nuevo" },
  { id: "elige-curso", t: "Elegir curso" },
  { id: "curso-nuevo", t: "La página del curso" },
  { id: "buscar", t: "Buscar" },
  { id: "tu-mapa", t: "Tu mapa" },
];

const PASOS = 60;
const FORMAS = [
  { t: "Datos tal cual", s: 0, fin: 40, ritmo: 7 },
  { t: "Datos estandarizados", s: 1, fin: 4, ritmo: 1.6 },
];

/** La figura del Inicio: el mismo modelo aprende rápido o lento según cómo recibe los datos. Son los 20.640 distritos de la lección. */
function FigInicio({ r }: { r: Resumen }) {
  const [i, setI] = useState(0);
  const f = FORMAS[i];
  const p = usarPelicula(f.fin, f.ritmo);
  const formas = useMemo(() => FORMAS.map(({ s }) => {
    const v = valle(r, s, s);
    return { v, camino: camino2(v.H, v.e0, v.etaMejor, PASOS), pasos: pasosHasta(v.H, v.e0, v.etaMejor, 0.01) };
  }), [r]);
  const { v, camino, pasos } = formas[i];
  const k = Math.min(p.fin - 1, Math.floor(p.t + 1e-9));
  const u = fase(p.t - k, 0, 1);
  const e: Par = [mezcla(camino[k][0], camino[k + 1][0], u), mezcla(camino[k][1], camino[k + 1][1], u)];
  return (
    <div ref={p.caja} className="inicio-figura glass-card">
      <div className="segmentado" role="group" aria-label="Cómo recibe los datos el modelo">
        {FORMAS.map((q, j) => <button key={q.t} type="button" aria-pressed={i === j} onClick={() => { setI(j); p.ir(0, true); }}>{q.t}</button>)}
      </div>
      <Grafico x={{ de: -132, a: 132, titulo: "Lo que le falta al precio base (miles de USD)", corto: "Le falta al precio base" }} y={{ de: -84, a: 84, titulo: "Lo que le falta a la pendiente" }} alto={320} iguales describe={`Un modelo busca el menor error. Paso ${k + 1} de ${p.fin}`}>
        {(g) => (
          <>
            <Curvas v={v} g={g} niveles={9} tope={26000} />
            <path clipPath={g.corte} d={trazo(camino.slice(0, k + 1).map((q) => [g.X(q[0]), g.Y(q[1])]))} fill="none" stroke="var(--tinta)" strokeWidth={i ? 1.75 : 1} strokeOpacity={i ? 0.7 : 0.3} strokeLinejoin="round" />
            <path clipPath={g.corte} d={trazo([...camino.slice(Math.max(0, k - 2), k + 1), e].map((q) => [g.X(q[0]), g.Y(q[1])]))} fill="none" stroke="var(--tinta)" strokeWidth={2.25} strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={g.X(0)} cy={g.Y(0)} r={5} fill="var(--serie-2)" />
            <Punto x={g.X(e[0])} y={g.Y(e[1])} r={7} color="var(--tinta)" />
          </>
        )}
      </Grafico>
      <Transporte p={p} dice={`paso ${Math.min(p.fin, Math.floor(p.t + 1e-9))} de ${p.fin}`} salto={1} />
      <p className="inicio-dice" aria-live="polite">Llega al 1&nbsp;% en <b>{num(pasos)} pasos</b>. Cambia los datos y mira qué pasa.</p>
    </div>
  );
}

const CURSOS = [
  { t: "AI Engineering", para: "Para ser AI engineer", color: "var(--serie-1)", sabes: "Construyes agentes y apps con modelos, y demuestras que funcionan.", hechas: ai.numeros.publicadas, total: ai.numeros.hoy, ve: "#otros-cursos" },
  { t: "ML y Deep Learning", para: "Para ser ML engineer", color: "var(--serie-2)", sabes: "Entrenas un modelo, explicas por qué funciona y lo dejas en producción.", hechas: ml.numeros.mlPublicadas, total: ml.numeros.mlHoy, ve: "#curso-nuevo" },
  { t: "Data Science", para: "Para ser data scientist", color: "var(--serie-3)", sabes: "Respondes una pregunta con datos y sabes cuánto confiar en la respuesta.", hechas: ds.numeros.publicadas, total: ds.numeros.hoy, ve: "#otros-cursos" },
];

const llano = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const TEMAS = ([["ml", ml], ["ai", ai], ["ds", ds]] as const).flatMap(([curso, c]) =>
  c.areas.flatMap((a) => a.temas.map((t) => {
    const lecciones = (t.d as string[]).map((x) => x.split("|"));
    return { curso, tema: t.t, h: t.h, lecciones, texto: llano([t.t, a.t, ...lecciones.map((l) => l[1])].join(" ")) };
  })),
);
const MUESTRA = 6;

/** Busca de verdad en los temas de los tres cursos, sin servidor: el índice viaja con la página. */
function Buscador() {
  const [q, setQ] = useState("");
  const palabras = llano(q).split(/\s+/).filter(Boolean);
  const hay = palabras.length ? TEMAS.filter((t) => palabras.every((w) => t.texto.includes(w))) : [];
  // Primero los temas que lo llevan en el nombre.
  const orden = [...hay].sort((a, b) => Number(llano(b.tema).includes(palabras[0])) - Number(llano(a.tema).includes(palabras[0])));
  return (
    <div className="buscador">
      <label htmlFor="busca">Un concepto, una técnica o una herramienta</label>
      <input id="busca" type="search" autoComplete="off" placeholder="Por ejemplo, atención" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="buscador-ideas">{["gradiente", "RAG", "A/B", "Kubernetes"].map((t) => <button key={t} type="button" className="pill" onClick={() => setQ(t)}>{t}</button>)}</div>
      <p className="buscador-total" aria-live="polite">{!palabras.length ? `${num(TEMAS.length)} temas en los tres cursos` : hay.length ? `${num(hay.length)} ${hay.length === 1 ? "tema" : "temas"}${hay.length > MUESTRA ? `, aquí van ${MUESTRA}` : ""}` : "Nada con ese nombre. Prueba con otra palabra."}</p>
      <ul className="mapa-temas">
        {orden.slice(0, MUESTRA).map((t) => (
          <li key={t.curso + t.tema}>
            <span className="buscador-curso">{CURSO[t.curso]}</span>
            <div><b>{t.tema}</b><p>{t.lecciones.length ? `${t.lecciones[0][1]}${t.h ? " · ya publicada" : ""}` : "Sin lección todavía"}</p></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Muestra del Inicio y de la página del curso. Funciona con los temarios reales; no toca el sitio. */
export function AppNueva({ r }: { r: Resumen }) {
  return (
    <article className="glass-reader lectura">
      <header className="portada glass-destacada inicio" id="inicio-nuevo">
        <div>
          <div className="fila"><span className="insignia">Muestra del Inicio nuevo</span></div>
          <h1>Entiende la IA <em>por dentro</em>.</h1>
          <p className="bajada">Mueves el modelo, lees la demostración y corres el código. Cada número sale de datos reales.</p>
          <div className="demo-pie" style={{ marginTop: 26 }}>
            <a className="boton-luz" href="#leccion">Abrir una lección</a>
            <a className="pill" href="#elige-curso">Elegir curso</a>
          </div>
        </div>
        <FigInicio r={r} />
      </header>
      <div className="cuerpo">
        <section className="idea" id="elige-curso">
          <h2><span>Elige por lo que quieres hacer</span></h2>
          <div className="tres-cursos">
            {CURSOS.map((c) => (
              <a key={c.t} className="glass-card" href={c.ve} style={{ "--c": c.color, "--v": c.hechas / c.total } as React.CSSProperties}>
                <span className="para"><i />{c.para}</span>
                <h3>{c.t}</h3>
                <p>{c.sabes}</p>
                <span className="riel" aria-hidden="true"><i /></span>
                <span className="hay">{num(c.hechas)} de {num(c.total)} lecciones publicadas</span>
              </a>
            ))}
          </div>
        </section>
        <section className="idea" id="curso-nuevo">
          <h2><span>La página del curso</span></h2>
          <p className="clave">Entras y sabes qué hacer hoy. La lista completa queda más abajo, no primero.</p>
          <TuDia />
        </section>
        <section className="idea" id="buscar">
          <h2><span>Buscar</span></h2>
          <p className="clave">Encuentra un tema sin saber en qué curso vive. Hoy no se puede.</p>
          <Buscador />
        </section>
        <section className="idea" id="tu-mapa">
          <h2><span>Tu mapa</span></h2>
          <p className="clave">Cada casilla es un tema del oficio. En la app se llenaría con lo que resuelves; aquí muestra lo que ya está publicado.</p>
          <Mapa inicial={0} />
        </section>
      </div>
    </article>
  );
}
