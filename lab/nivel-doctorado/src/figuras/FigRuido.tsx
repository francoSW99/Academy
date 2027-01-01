import { useDeferredValue, useMemo, useState } from "react";
import { camino2, enjambre, limiteSgd, type Par, pisoSgd, type Resumen, tasaEn, teoriaSgd, valle } from "../nucleo/descenso";
import { mezcla, trazo } from "../nucleo/escalas";
import { num, sig } from "../nucleo/numeros";
import { Figura, Grafico, Punto, Tabla } from "../piezas/Grafico";
import { Transporte, usarPelicula } from "../piezas/pelicula";
import { Curvas } from "./FigValle";

const PASOS = 120;
const CORRIDAS = 300;
const TAU = 20;
const TOPE = 0.3;
const LOTES = [
  { b: 1, t: "1" },
  { b: 10, t: "10" },
  { b: 100, t: "100" },
  { b: 0, t: "Todos" },
];

/** La suma de las varianzas del gradiente de un solo distrito, en el mínimo: el ruido de la proposición 3. */
export const trazaRuido = (r: Resumen) => 4 * (r.r2x[0] + r.r2x[2]);

export function FigRuido({ r }: { r: Resumen }) {
  const v = useMemo(() => valle(r, 1, 0), [r]);
  const [eta, setEta] = useState(0.05);
  const [lote, setLote] = useState(10);
  const [baja, setBaja] = useState(false);
  const et = useDeferredValue(eta);
  const B = lote || r.n;
  const tau = baja ? TAU : null;
  const p = usarPelicula(PASOS, 13);
  const e = useMemo(() => enjambre(r, v.e0, et, B, PASOS, tau, CORRIDAS, 7), [r, v, et, B, tau]);
  const teoria = useMemo(() => (lote ? teoriaSgd(r, v.e0, et, B, PASOS, tau) : e.media), [r, v, et, B, tau, lote, e]);
  const sinRuido = useMemo(() => {
    if (tau === null) return camino2(v.H, v.e0, et, PASOS);
    const c: Par[] = [v.e0];
    for (let t = 0; t < PASOS; t++) c.push([c[t][0] * (1 - 2 * tasaEn(et, t, tau)), c[t][1] * (1 - r.lambda * tasaEn(et, t, tau))]);
    return c;
  }, [v, et, tau, r]);
  const limites = useMemo(() => LOTES.map((l) => (l.b ? limiteSgd(r, l.b) : 2 / r.lambda)), [r]);
  const limite = limites[LOTES.findIndex((l) => l.b === lote)];
  const piso = useMemo(() => (lote ? pisoSgd(r, et, B) : et < 2 / r.lambda ? 0 : Infinity), [r, et, B, lote]);
  const k = Math.min(PASOS - 1, Math.floor(p.t + 1e-9));
  const u = p.t - k;
  const pasa = eta >= limite && !baja;
  const rmse = (extra: number) => num(Math.round(Math.sqrt(r.ecm + extra) * 10) * 100);
  return (
    <Figura
      n={4}
      titulo="300 corridas a la vez, cada una con su propio azar"
      pie={
        <>
          <b>Simulación con datos reales:</b> en cada paso, cada corrida sortea su lote entre los 20.640 distritos, con reposición (semilla 7). Ingreso centrado.
          La línea de rayas no es un ajuste: es el promedio exacto sobre todos los sorteos posibles, calculado con los momentos de los datos.
        </>
      }
      tabla={
        <Tabla
          titulo="Límite de η y piso del error según el lote"
          cabeza={["Lote", "Límite de η", "Piso con η = 0,005", "Piso con η = 0,02", "Piso con η = 0,05", "Piso con η = 0,1"]}
          filas={LOTES.map((l, i) => [
            l.b ? l.b : "Todos",
            num(limites[i], 3),
            ...[0.005, 0.02, 0.05, 0.1].map((h) => (l.b ? (h < limites[i] ? sig(pisoSgd(r, h, l.b)) : "explota") : "0")),
          ])}
        />
      }
    >
      <div ref={p.caja}>
        <div className="fila-controles">
          <div className="control" style={{ flex: "0 1 auto" }}>
            <span className="etiqueta">Distritos por lote</span>
            <div className="segmentado" role="group" aria-label="Distritos por lote">
              {LOTES.map((l) => <button key={l.t} type="button" aria-pressed={l.b === lote} onClick={() => setLote(l.b)}>{l.t}</button>)}
            </div>
          </div>
          <div className="control">
            <label htmlFor="eta4">Tasa de aprendizaje η <output className="m-tasa">{num(eta, 3)}</output></label>
            <div className="con-tope">
              <input id="eta4" type="range" className="rango" min={0.005} max={TOPE} step={0.005} value={eta} style={{ "--p": `${(100 * (eta - 0.005)) / (TOPE - 0.005)}%` } as React.CSSProperties} onChange={(ev) => setEta(Number(ev.target.value))} />
              <span className="tope" style={{ left: `calc(10px + (100% - 20px) * ${(limite - 0.005) / (TOPE - 0.005)})` }}>límite {num(limite, 3)}</span>
            </div>
          </div>
          <div className="control" style={{ flex: "0 1 auto" }}>
            <span className="etiqueta">La tasa</span>
            <div className="segmentado" role="group" aria-label="Cómo cambia la tasa">
              <button type="button" aria-pressed={!baja} onClick={() => setBaja(false)}>Fija</button>
              <button type="button" aria-pressed={baja} onClick={() => setBaja(true)}>Que baja</button>
            </div>
          </div>
        </div>
        <div className="paneles ancho-izq">
          <div>
            <p className="panel-titulo">Dónde está cada corrida <span>lotes de {lote ? lote : num(r.n)}</span></p>
            <Grafico x={{ de: -128, a: 128, titulo: "Lo que le falta a b (miles de USD)" }} y={{ de: -80, a: 80, titulo: "Lo que le falta a w" }} alto={356} iguales describe={`300 corridas de descenso con lotes de ${lote || r.n}, en el paso ${k + 1}`}>
              {(g) => {
                const aqui = 2 * CORRIDAS * k;
                const sigue = aqui + 2 * CORRIDAS;
                let d = "";
                for (let c = 0; c < CORRIDAS; c++) {
                  const x = g.X(mezcla(e.pos[aqui + 2 * c], e.pos[sigue + 2 * c], u));
                  const y = g.Y(mezcla(e.pos[aqui + 2 * c + 1], e.pos[sigue + 2 * c + 1], u));
                  if (x > g.izq - 4 && x < g.ancho + 4 && y > 0 && y < g.alto) d += `M${(x - 2.4).toFixed(1)} ${y.toFixed(1)}a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0`;
                }
                return (
                  <>
                    <Curvas v={v} g={g} niveles={9} tope={23000} />
                    <g clipPath={g.corte}>
                      <path d={trazo(sinRuido.slice(0, k + 2).map((q) => [g.X(q[0]), g.Y(q[1])]))} className="referencia" />
                      <path d={d} fill="var(--tinta)" fillOpacity={lote ? 0.62 : 1} />
                    </g>
                    <circle cx={g.X(v.e0[0])} cy={g.Y(v.e0[1])} r={5} fill="none" stroke="var(--tinta)" strokeWidth={1.5} />
                  </>
                );
              }}
            </Grafico>
            <ul className="leyenda">
              <li><i className="punto" style={{ background: "var(--tinta)" }} />una corrida</li>
              <li><i className="rayas" style={{ borderColor: "var(--tenue)" }} />el camino sin ruido</li>
            </ul>
          </div>
          <div>
            <p className="panel-titulo">Lo que sobra de error <span>J(w) − J(w*)</span></p>
            <Grafico
              x={{ de: 0, a: PASOS, titulo: "Pasos dados", marcas: [0, 30, 60, 90, 120] }}
              y={{ de: 1, a: 100000, titulo: "En (miles de USD)², escala logarítmica", corto: "(miles de USD)², escala log", log: true, marcas: [1, 10, 100, 1000, 10000, 100000], formato: (q) => num(q) }}
              alto={280}
              salto={5}
              describe="Lo que sobra de error por paso: promedio, banda y teoría"
              lectura={(x) => {
                const t = Math.round(x);
                return {
                  en: t,
                  titulo: `Paso ${t}`,
                  filas: [
                    { nombre: "promedio de 300", valor: sig(e.media[t]), color: "var(--tinta)" },
                    { nombre: "teoría exacta", valor: sig(teoria[t]), color: "var(--tenue)" },
                    { nombre: "8 de cada 10", valor: `${sig(e.p10[t], 2)} a ${sig(e.p90[t], 2)}` },
                  ],
                };
              }}
            >
              {(g) => {
                const hasta = Array.from({ length: k + 2 }, (_, t) => t);
                const Y = (q: number) => g.Y(Math.max(1e-3, q));
                return (
                  <>
                    <g clipPath={g.corte}>
                      {lote > 0 && <path d={`${trazo(hasta.map((t) => [g.X(t), Y(e.p90[t])]))}L${hasta.slice().reverse().map((t) => `${g.X(t).toFixed(1)} ${Y(e.p10[t]).toFixed(1)}`).join("L")}Z`} fill="var(--tinta)" fillOpacity={0.14} />}
                      <path d={trazo(hasta.map((t) => [g.X(t), Y(e.media[t])]))} fill="none" stroke={pasa ? "var(--falso)" : "var(--tinta)"} strokeWidth={2.5} strokeLinejoin="round" />
                      <path className="referencia" d={trazo(Array.from(teoria, (q, t) => [g.X(t), Y(q)]))} />
                    </g>
                    {lote > 0 && !baja && Number.isFinite(piso) && piso > 1 && <text className="fuerte halo" x={g.X(PASOS) - 4} y={Math.min(g.alto - g.aba - 8, Y(piso) + 24)} textAnchor="end">piso: {sig(piso)}</text>}
                    {pasa && <text className="fuerte halo" x={g.X(PASOS) - 4} y={g.arr + 20} textAnchor="end">explota</text>}
                    <Punto x={g.X(p.t)} y={Y(mezcla(e.media[k], e.media[k + 1], u))} r={5} color={pasa ? "var(--falso)" : "var(--tinta)"} />
                  </>
                );
              }}
            </Grafico>
            <ul className="leyenda">
              <li><i style={{ borderColor: "var(--tinta)" }} />promedio</li>
              {lote > 0 && <li><i className="banda" style={{ background: "var(--tinta)", opacity: 0.25 }} />8 de cada 10 corridas</li>}
              <li><i className="rayas" style={{ borderColor: "var(--tenue)" }} />teoría exacta</li>
            </ul>
            <dl className="lecturas">
              <div><dt>Error típico al final</dt><dd>{pasa ? "sin límite" : `${rmse(baja ? teoria[PASOS] : piso)} USD`}</dd></div>
              <div><dt>En el mínimo</dt><dd>{rmse(0)} USD</dd></div>
            </dl>
          </div>
        </div>
        <Transporte p={p} dice={`paso ${k + 1} de ${PASOS}`} salto={10} />
      </div>
    </Figura>
  );
}
