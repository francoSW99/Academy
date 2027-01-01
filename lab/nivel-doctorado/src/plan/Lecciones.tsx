import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import datos from "../../datos/lecciones.json";
import { mezcla, trazo } from "../nucleo/escalas";
import { num, sig } from "../nucleo/numeros";
import { type Eje, Grafico, Punto } from "../piezas/Grafico";
import { usarViaje } from "../piezas/pelicula";

type Tono = 1 | 2 | 3 | "tenue" | "tinta";
type Par = [number, number];
type EjeDato = { de: number; a: number; titulo: string; corto: string; log?: boolean; marcas?: number[]; por100?: boolean };
type Linea = { n: string; c: Tono; p: Par[]; rayas?: boolean; marca?: boolean };
type Dibujo = {
  titulo: string;
  pie: string;
  x?: EjeDato;
  y?: EjeDato;
  lineas?: Linea[];
  puntos?: { x: number; y: number; t: string; c: Tono; l: string; r?: number }[];
  leyenda?: { n: string; c: Tono }[];
  nube?: Par[];
  ejes?: { n: string; c: Tono; de: Par; a: Par }[];
  iguales?: boolean;
  barras?: { t: string; v: { n: string; c: Tono; v: number }[] }[];
  tope?: number;
  unidad?: string;
  dec?: number;
};
type Ficha = {
  id: string;
  curso: string;
  t: string;
  lista?: boolean;
  corrige: { n?: number; t: string }[];
  hoy: { salta: number; mueve: number; quieto: number; dice: string };
  mueve: string;
  demuestra: [string, string];
  rehace: [string, string, string][];
  falla: [string, string];
  problemas: string[];
};
const FICHAS = datos.fichas as unknown as Ficha[];
const DIBUJOS = datos.figuras as unknown as Record<string, Dibujo>;
const tinta = (c: Tono) => (c === "tenue" ? "var(--tenue)" : c === "tinta" ? "var(--tinta)" : `var(--serie-${c})`);
const ejeDe = ({ por100, ...e }: EjeDato): Eje => (por100 ? { ...e, formato: (v) => `${num(100 * v)} %` } : e);
const dice = (e: EjeDato, v: number) => (e.por100 ? `${num(100 * v, 1)} %` : sig(v, e.log ? 2 : 3));
const LADOS: Record<string, { dx: number; dy: number; ancla: "start" | "end" }> = { der: { dx: 10, dy: -9, ancla: "start" }, izq: { dx: -10, dy: -9, ancla: "end" }, aba: { dx: 10, dy: 20, ancla: "start" } };
/** El texto de una ficha puede traer código entre comillas invertidas. */
const conCodigo = (t: string) => t.split("`").map((p, i) => (i % 2 ? <code key={i}>{p}</code> : p));

/** Dibuja la figura de cualquier lección a partir de sus datos: líneas, puntos, una nube con ejes, o barras. */
function FigFicha({ d }: { d: Dibujo }) {
  const id = useId();
  const [u, ir] = usarViaje(0, 1100);
  useEffect(() => ir(1), []);
  const titulo = <p className="panel-titulo">{d.titulo}</p>;
  const pie = <p className="figura-pie">{d.pie}</p>;
  if (d.barras)
    return (
      <div>
        {titulo}
        <ul className="barritas">
          {d.barras.map((b) => (
            <li key={b.t}>
              <span>{b.t}</span>
              {b.v.map((v) => (
                <span key={v.n} className="barrita">
                  <i style={{ width: `${(82 * u * v.v) / (d.tope ?? 100)}%`, background: tinta(v.c) }} />
                  <b>{num(v.v, d.dec)}{d.unidad}</b>
                </span>
              ))}
            </li>
          ))}
        </ul>
        {d.barras[0].v.length > 1 && <ul className="leyenda">{d.barras[0].v.map((v) => <li key={v.n}><i className="banda" style={{ background: tinta(v.c) }} />{v.n}</li>)}</ul>}
        {pie}
      </div>
    );
  const { x, y, lineas = [], puntos = [] } = d as Required<Dibujo>;
  const conDatos = lineas.filter((l) => l.p.length > 2);
  const paso = x.log ? Math.log10 : (v: number) => v;
  const cerca = (l: Linea, v: number) => l.p.reduce((a, b) => (Math.abs(paso(b[0]) - paso(v)) < Math.abs(paso(a[0]) - paso(v)) ? b : a));
  return (
    <div>
      {titulo}
      <Grafico
        x={ejeDe(x)}
        y={ejeDe(y)}
        alto={300}
        iguales={d.iguales}
        derecha={18}
        describe={`${d.titulo}. Eje horizontal: ${x.titulo}. Eje vertical: ${y.titulo}.`}
        salto={x.log ? undefined : (x.a - x.de) / 20}
        lectura={conDatos.length ? (v) => {
          const en = cerca(conDatos[0], v)[0];
          return { en, titulo: `${x.corto}: ${dice(x, en)}`, filas: conDatos.map((l) => ({ nombre: l.n, valor: dice(y, cerca(l, en)[1]), color: tinta(l.c) })) };
        } : undefined}
      >
        {(g) => (
          <g clipPath={u < 1 ? `url(#${id})` : undefined}>
            <clipPath id={id}><rect width={mezcla(g.izq, g.ancho, u)} height={g.alto} /></clipPath>
            {d.nube?.map(([a, b], i) => <circle key={i} cx={g.X(a)} cy={g.Y(b)} r={2} fill="var(--tenue)" opacity={0.55} />)}
            {d.ejes?.map((e) => <line key={e.n} x1={g.X(e.de[0])} y1={g.Y(e.de[1])} x2={g.X(e.a[0])} y2={g.Y(e.a[1])} stroke={tinta(e.c)} strokeWidth={3.5} strokeLinecap="round" clipPath={g.corte} />)}
            {lineas.map((l, i) => <path key={i} d={trazo(l.p.map(([a, b]) => [g.X(a), g.Y(b)]))} fill="none" stroke={tinta(l.c)} strokeWidth={l.rayas ? 1.5 : 2.6} strokeDasharray={l.rayas ? "6 4" : undefined} strokeLinejoin="round" strokeLinecap="round" clipPath={g.corte} />)}
            {lineas.filter((l) => l.marca).flatMap((l, i) => l.p.map(([a, b]) => <circle key={`${i}-${a}`} cx={g.X(a)} cy={g.Y(b)} r={3.2} fill={tinta(l.c)} />))}
            {puntos.map((p, i) => {
              const { dx, dy, ancla } = LADOS[p.l];
              return (
                <g key={i}>
                  <Punto x={g.X(p.x)} y={g.Y(p.y)} r={p.r ?? 6} color={tinta(p.c)} />
                  {p.t && <text className="rotulo halo" x={g.X(p.x) + dx} y={g.Y(p.y) + dy} textAnchor={ancla}>{p.t}</text>}
                </g>
              );
            })}
          </g>
        )}
      </Grafico>
      <ul className="leyenda">
        {lineas.filter((l) => l.n).map((l) => <li key={l.n}><i className={l.rayas ? "rayas" : undefined} style={{ borderColor: tinta(l.c), borderTopWidth: l.rayas ? 2 : 3 }} />{l.n}</li>)}
        {d.ejes?.map((e) => <li key={e.n}><i style={{ borderColor: tinta(e.c), borderTopWidth: 3 }} />{e.n}</li>)}
        {d.leyenda?.map((l) => <li key={l.n}><i className="punto" style={{ background: tinta(l.c) }} />{l.n}</li>)}
      </ul>
      {pie}
    </div>
  );
}

const Cuadritos = ({ h }: { h: Ficha["hoy"] }) => (
  <span className="cuadritos" aria-hidden="true">
    {(["salta", "mueve", "quieto"] as const).flatMap((q) => Array.from({ length: h[q] }, (_, i) => <i key={q + i} data-q={q} />))}
  </span>
);
const Fila = ({ que, children }: { que: string; children: ReactNode }) => <div><dt>{que}</dt><dd>{children}</dd></div>;

/** Las 15 lecciones publicadas: se elige una y se ve qué le falta, cómo se mueve y la figura que gana. */
export function Lecciones() {
  const [cual, setCual] = useState(FICHAS.findIndex((f) => f.id === "entropia-y-perdidas"));
  const caja = useRef<HTMLDivElement | null>(null);
  const f = FICHAS[cual];
  const ve = (i: number) => {
    setCual(i);
    // En el celular la lista queda arriba: se baja sola hasta la ficha.
    const arriba = caja.current?.getBoundingClientRect().top ?? 0;
    if (arriba > innerHeight * 0.7 || arriba < 0) caja.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <>
      <ul className="leyenda" aria-label="Qué hace el dibujo al cambiar de paso">
        <li><i className="cuadrito" data-q="salta" />salta</li>
        <li><i className="cuadrito" data-q="mueve" />se mueve</li>
        <li><i className="cuadrito" data-q="quieto" />queda quieto</li>
      </ul>
      <ol className="elige" aria-label="Elige una lección">
        {FICHAS.map((e, i) => (
          <li key={e.id}>
            <button type="button" aria-pressed={i === cual} onClick={() => ve(i)}>
              <span><b>{e.curso}</b> {e.t}</span>
              <Cuadritos h={e.hoy} />
            </button>
          </li>
        ))}
      </ol>
      <div className="leccion-ficha glass-card" ref={caja} aria-live="polite">
        <div className="leccion-cabeza">
          <div>
            <p className="figura-numero">{f.curso}{f.lista && " · ya está hecha en la muestra"}</p>
            <h3>{f.t}</h3>
          </div>
          <div className="leccion-mueve">
            <button type="button" className="pill" aria-label="Lección anterior" disabled={cual === 0} onClick={() => setCual(cual - 1)}>Anterior</button>
            <button type="button" className="pill" aria-label="Lección siguiente" disabled={cual === FICHAS.length - 1} onClick={() => setCual(cual + 1)}>Siguiente</button>
          </div>
        </div>
        <div className="leccion-cuerpo">
          <dl className="leccion-filas">
            <Fila que="Se corrige">
              <ul>{f.corrige.map((c) => <li key={c.t}>{c.n && <b className="de-fondo">Error de fondo {c.n}. </b>}{conCodigo(c.t)}</li>)}</ul>
            </Fila>
            <Fila que="Cómo se mueve">{f.hoy.dice} <b>Nuevo:</b> {conCodigo(f.mueve)}</Fila>
            <Fila que="Qué demuestra"><b>{f.demuestra[0]}.</b> {conCodigo(f.demuestra[1])}</Fila>
            <Fila que="Qué paper rehace">
              <ul>{f.rehace.map(([a, url, t]) => <li key={a}><a href={url} target="_blank" rel="noreferrer">{a}</a>. {t}</li>)}</ul>
            </Fila>
            <Fila que="La falla que trae"><b>{f.falla[0]}.</b> {conCodigo(f.falla[1])}</Fila>
            <Fila que="Tres problemas">
              <ol>{f.problemas.map((p, i) => <li key={p}><span className="estrellas" aria-label={["Aplicar", "Decidir", "Demostrar"][i]}>{"★".repeat(i + 1)}</span> {conCodigo(p)}</li>)}</ol>
            </Fila>
          </dl>
          <div className="leccion-figura"><FigFicha key={f.id} d={DIBUJOS[f.id]} /></div>
        </div>
        {f.lista && <p className="demo-pie"><a className="boton-luz" href="#leccion">Ver la lección terminada</a></p>}
      </div>
    </>
  );
}
