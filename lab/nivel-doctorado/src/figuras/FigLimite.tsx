import { useMemo } from "react";
import { camino1, error1, type Resumen } from "../nucleo/descenso";
import { fase, mezcla, trazo } from "../nucleo/escalas";
import { num, sig } from "../nucleo/numeros";
import { Figura, Grafico, Punto, Tabla } from "../piezas/Grafico";
import { Transporte, usarPelicula, usarViaje } from "../piezas/pelicula";

const PARTE = 5;
const PASOS = 20;
const TOPE = 0.32;

/** Qué hace el camino según el factor 1 − ηλ. */
export function regimen(factor: number): { nombre: string; que: string; tono: "bien" | "medio" | "mal" } {
  if (Math.abs(factor) < 0.004) return { nombre: "Llega en un paso", que: "η vale justo 1/λ.", tono: "bien" };
  if (factor > 0) return { nombre: "Baja sin rebotar", que: "Se acerca siempre por el mismo lado.", tono: "bien" };
  if (factor > -0.9995) return { nombre: "Zigzaguea y llega", que: "Cada paso cruza el mínimo, pero queda más cerca.", tono: "medio" };
  if (factor >= -1.0005) return { nombre: "Rebota para siempre", que: "Cruza el mínimo y queda a la misma distancia.", tono: "mal" };
  return { nombre: "Diverge", que: "Cada paso cruza el mínimo y queda más lejos.", tono: "mal" };
}

const ATAJOS = [
  { v: 0.02, t: "0,02" },
  { v: 0.1, t: "0,1" },
  { v: -1, t: "1/λ" },
  { v: 0.25, t: "0,25" },
  { v: -2, t: "2/λ" },
  { v: 0.3, t: "0,3" },
];

export function FigLimite({ r }: { r: Resumen }) {
  const [eta, viaja] = usarViaje(0.25);
  const p = usarPelicula(PASOS, 2.2);
  const camino = useMemo(() => camino1(r, PARTE, eta, PASOS), [r, eta]);
  const factor = 1 - eta * r.lambda;
  const e0 = Math.abs(PARTE - r.w);
  const k = Math.min(PASOS - 1, Math.floor(p.t + 1e-9));
  const u = fase(p.t - k, 0.1, 0.9);
  const w = mezcla(camino[k], camino[k + 1], u);
  const reg = regimen(factor);
  const limite = 2 / r.lambda;
  const color = reg.tono === "mal" ? "var(--falso)" : "var(--tinta)";
  const aUno = Math.abs(factor) >= 1 ? Infinity : Math.abs(factor) < 1e-6 ? 1 : Math.ceil(Math.log(0.01) / Math.log(Math.abs(factor)));
  const ver = { de: -41, a: 125 };
  const curva = Array.from({ length: 84 }, (_, i) => ver.de + 2 * i);
  const pone = (v: number, ya = false) => viaja(v === -1 ? 1 / r.lambda : v === -2 ? limite : v, ya);
  const dist = (v: number) => Math.max(1e-9, Math.abs(v - r.w));
  return (
    <Figura
      n={2}
      titulo="El mismo error, con la η que tú elijas"
      pie={
        <>
          <b>Cómo leerla:</b> cada paso multiplica la distancia al mínimo por el factor 1 − ηλ. Aquí λ = {num(r.lambda, 2)}, la curvatura del error con los
          20.640 distritos. En escala logarítmica, multiplicar siempre por lo mismo dibuja una recta.
        </>
      }
      tabla={
        <Tabla
          titulo="Distancia al mínimo según η"
          cabeza={["η", "Factor", "Qué hace", "Distancia tras 10 pasos"]}
          filas={[0.02, 0.05, 0.1, 1 / r.lambda, 0.2, 0.25, limite, 0.3].map((v) => {
            const f = 1 - v * r.lambda;
            return [num(v, 3), num(f, 3), regimen(f).nombre, sig(e0 * Math.abs(f) ** 10)];
          })}
        />
      }
    >
      <div ref={p.caja}>
        <div className="fila-controles" style={{ alignItems: "center" }}>
          <div className="control">
            <label htmlFor="eta2">Tasa de aprendizaje η <output className="m-tasa">{num(eta, 3)}</output></label>
            <input id="eta2" type="range" className="rango" min={0.005} max={TOPE} step={0.001} value={eta} style={{ "--p": `${(100 * (eta - 0.005)) / (TOPE - 0.005)}%` } as React.CSSProperties} onChange={(e) => pone(Number(e.target.value), true)} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {ATAJOS.map((a) => {
              const v = a.v === -1 ? 1 / r.lambda : a.v === -2 ? limite : a.v;
              return <button key={a.t} type="button" className="pill" style={{ paddingInline: 13 }} aria-pressed={Math.abs(v - eta) < 0.0006} onClick={() => pone(a.v)}>{a.t}</button>;
            })}
          </div>
        </div>
        <div className="paneles dos">
          <div>
            <p className="panel-titulo">El factor por paso <span>|1 − ηλ| = {num(Math.abs(factor), 2)}</span></p>
            <Grafico x={{ de: 0, a: TOPE, titulo: "Tasa de aprendizaje η", marcas: [0, 0.1, 0.2, 0.3] }} y={{ de: 0, a: 1.4, titulo: "Cuánto queda de la distancia", marcas: [0, 0.5, 1] }} alto={270} describe={`El factor por paso según la tasa. Con ${num(eta, 3)} vale ${num(Math.abs(factor), 2)}: ${reg.nombre}`}>
              {(g) => (
                <>
                  <rect x={g.X(0)} y={g.Y(1.4)} width={g.X(TOPE) - g.X(0)} height={g.Y(1) - g.Y(1.4)} fill="var(--falso)" fillOpacity={0.1} />
                  <line className="referencia" x1={g.X(0)} x2={g.X(TOPE)} y1={g.Y(1)} y2={g.Y(1)} />
                  <text className="rotulo" x={g.X(0) + 8} y={g.Y(1) - 9}>más de 1: diverge</text>
                  <line x1={g.X(limite)} x2={g.X(limite)} y1={g.Y(1)} y2={g.Y(0)} className="referencia" />
                  <text className="rotulo halo" x={g.X(limite) - 7} y={g.Y(0) - 10} textAnchor="end">2/λ = {num(limite, 3)}</text>
                  <text className="rotulo halo" x={g.X(1 / r.lambda)} y={g.Y(Math.min(0.8, 104 / (g.ancho - g.izq - g.der) + 0.09))} textAnchor="middle">1/λ = {num(1 / r.lambda, 3)}</text>
                  <path d={trazo([[g.X(0), g.Y(1)], [g.X(1 / r.lambda), g.Y(0)], [g.X(TOPE), g.Y(TOPE * r.lambda - 1)]])} fill="none" stroke="var(--linea)" strokeWidth={2} strokeLinejoin="round" />
                  <Punto x={g.X(eta)} y={g.Y(Math.abs(factor))} r={8} color={reg.tono === "mal" ? "var(--falso)" : "var(--serie-1)"} />
                </>
              )}
            </Grafico>
          </div>
          <div>
            <p className="panel-titulo">El camino <span>paso {k + 1}, w = {num(camino[k + 1], 1)}</span></p>
            <Grafico x={{ ...ver, titulo: "Peso w", marcas: [0, 50, 100] }} y={{ de: 5500, a: 31500, titulo: "Error J(w)", marcas: [10000, 20000, 30000] }} alto={270} describe={`El camino sobre el error con η = ${num(eta, 3)}: ${reg.nombre}`}>
              {(g) => {
                const pts = camino.slice(0, k + 1).map((v): [number, number] => [g.X(v), g.Y(error1(r, v))]);
                const fuera = w < ver.de || w > ver.a;
                return (
                  <>
                    <path d={trazo(curva.map((v) => [g.X(v), g.Y(error1(r, v))]))} fill="none" stroke="var(--linea)" strokeWidth={2} clipPath={g.corte} />
                    <g clipPath={g.corte}>
                      <path d={trazo([...pts, [g.X(w), g.Y(mezcla(error1(r, camino[k]), error1(r, camino[k + 1]), u))]])} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
                      {pts.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={3.5} fill={color} />)}
                    </g>
                    <line x1={g.X(r.w)} x2={g.X(r.w)} y1={g.Y(r.ecm)} y2={g.alto - g.aba} className="optimo" />
                    {fuera ? (
                      <text className="fuerte halo" x={w < ver.de ? g.izq + 8 : g.ancho - g.der - 8} y={g.arr + 26} textAnchor={w < ver.de ? "start" : "end"}>{w < ver.de ? "← se salió del gráfico" : "se salió del gráfico →"}</text>
                    ) : (
                      <Punto x={g.X(w)} y={g.Y(mezcla(error1(r, camino[k]), error1(r, camino[k + 1]), u))} r={7} color={color} />
                    )}
                  </>
                );
              }}
            </Grafico>
          </div>
          <div>
            <p className="panel-titulo">La distancia al mínimo <span>escala logarítmica</span></p>
            <Grafico
              x={{ de: 0, a: PASOS, titulo: "Pasos dados", marcas: [0, 5, 10, 15, 20] }}
              y={{ de: 0.001, a: 1000, titulo: "|w − w*|", log: true, marcas: [0.001, 0.1, 10, 1000], formato: (v) => num(v, v < 1 ? (v < 0.01 ? 3 : 1) : 0) }}
              alto={250}
              salto={1}
              describe={`Distancia al mínimo por paso con η = ${num(eta, 3)}`}
              lectura={(x) => {
                const t = Math.round(x);
                return { en: t, titulo: `Paso ${t}`, filas: [{ nombre: "calculada paso a paso", valor: sig(Math.abs(camino[t] - r.w)), color: color }, { nombre: "según el teorema 1", valor: sig(e0 * Math.abs(factor) ** t), color: "var(--tenue)" }] };
              }}
            >
              {(g) => (
                <g clipPath={g.corte}>
                  <path className="referencia" d={trazo(Array.from({ length: PASOS + 1 }, (_, t) => [g.X(t), g.Y(Math.max(1e-12, e0 * Math.abs(factor) ** t))]))} />
                  {camino.map((v, t) => t <= p.t + 1e-6 && <circle key={t} cx={g.X(t)} cy={g.Y(dist(v))} r={5} fill={color} stroke="var(--superficie)" strokeWidth={2} />)}
                </g>
              )}
            </Grafico>
            <ul className="leyenda">
              <li><i className="punto" style={{ background: color }} />calculada paso a paso</li>
              <li><i className="rayas" style={{ borderColor: "var(--tenue)" }} />lo que dice el teorema 1</li>
            </ul>
          </div>
          <div style={{ alignSelf: "center" }}>
            <p className="regimen" style={{ color: reg.tono === "mal" ? "var(--falso-texto)" : undefined }}>{reg.nombre}</p>
            <p style={{ color: "var(--tenue)", fontSize: 16 }}>{reg.que}</p>
            <dl className="lecturas" style={{ marginTop: 10 }}>
              <div><dt>Factor por paso, 1 − ηλ</dt><dd>{num(factor, 3)}</dd></div>
              <div><dt>Pasos para quedar al 1 %</dt><dd>{Number.isFinite(aUno) ? num(aUno) : "nunca"}</dd></div>
              <div><dt>Distancia tras 20 pasos</dt><dd>{sig(e0 * Math.abs(factor) ** PASOS)}</dd></div>
            </dl>
          </div>
        </div>
        <Transporte p={p} dice={`paso ${Math.min(PASOS, k + 1)} de ${PASOS}`} />
      </div>
    </Figura>
  );
}
