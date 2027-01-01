import { useState } from "react";
import borde from "../../datos/borde.json";
import { trazo } from "../nucleo/escalas";
import { num, sig } from "../nucleo/numeros";
import { Figura, Grafico, Punto, Tabla } from "../piezas/Grafico";
import { Transporte, usarPelicula } from "../piezas/pelicula";

export type Borde = typeof borde;

/** La corrida del centro: a los 3.000 pasos llega a 25, el límite que fija η = 0,08. */
export function FigBorde() {
  const [cual, setCual] = useState(1);
  const p = usarPelicula(borde.pasos, 480);
  const c = borde.corridas[cual];
  const limite = 2 / c.tasa;
  const k = Math.min(c.curvatura.length - 1, Math.floor(p.t / borde.cada));
  const m = Math.min(c.min.length - 1, Math.floor(p.t / borde.tramo));
  const razones = borde.semillas[cual].razones;
  const llega = borde.semillas[cual].llega;
  return (
    <Figura
      n={5}
      titulo="Nuestra réplica: una red de 1.377 pesos, entrenada con todos sus datos"
      pie={
        <>
          <b>Experimento propio</b> (<code>lab/nivel-doctorado/datos/borde.py</code>): red 8 → 32 → 32 → 1 con tanh, 600 distritos elegidos con semilla 42, 3.000 pasos de
          descenso con todos los datos. La curvatura es el valor propio más grande del hessiano, medido cada 25 pasos.
        </>
      }
      tabla={
        <Tabla
          titulo="Curvatura final dividida por el límite, en cinco semillas"
          cabeza={["η", "Límite 2/η", "Curvatura final ÷ límite (5 semillas)", "Paso en que llega (5 semillas)", "Pasos en que el error sube"]}
          filas={borde.corridas.map((q, i) => [
            num(q.tasa, 2),
            num(2 / q.tasa, 1),
            `${num(Math.min(...borde.semillas[i].razones), 3)} a ${num(Math.max(...borde.semillas[i].razones), 3)}`,
            `${num(Math.min(...borde.semillas[i].llega))} a ${num(Math.max(...borde.semillas[i].llega))}`,
            `${num(q.sube)} de ${num(borde.pasos)}`,
          ])}
        />
      }
    >
      <div ref={p.caja}>
        <div className="fila-controles" style={{ marginTop: 14 }}>
          <div className="segmentado" role="group" aria-label="Tasa de aprendizaje de la red">
            {borde.corridas.map((q, i) => (
              <button key={q.tasa} type="button" aria-pressed={i === cual} onClick={() => setCual(i)}>η = {num(q.tasa, 2)}</button>
            ))}
          </div>
        </div>
        <div className="paneles dos">
          <div>
            <p className="panel-titulo">La curvatura más grande <span>{num(c.curvatura[k], 1)}</span></p>
            <Grafico
              x={{ de: 0, a: borde.pasos, titulo: "Pasos de entrenamiento", marcas: [0, 1000, 2000, 3000] }}
              y={{ de: 0, a: 46, titulo: "Curvatura L", marcas: [0, 10, 20, 30, 40] }}
              alto={310}
              salto={25}
              describe={`Curvatura durante el entrenamiento con η = ${num(c.tasa, 2)}: sube hasta ${num(limite, 1)} y se queda ahí`}
              lectura={(x) => {
                const i = Math.round(x / borde.cada);
                return { en: i * borde.cada, titulo: `Paso ${num(i * borde.cada)}`, filas: borde.corridas.map((q, j) => ({ nombre: `con η = ${num(q.tasa, 2)}`, valor: num(q.curvatura[i], 1), color: j === cual ? "var(--serie-3)" : "var(--tenue)" })) };
              }}
            >
              {(g) => (
                <>
                  {borde.corridas.map((q, i) => i !== cual && <path key={i} d={trazo(q.curvatura.map((v, j) => [g.X(j * borde.cada), g.Y(v)]))} fill="none" stroke="var(--tenue)" strokeOpacity={0.45} strokeWidth={1.5} />)}
                  <line x1={g.izq} x2={g.ancho - g.der} y1={g.Y(limite)} y2={g.Y(limite)} stroke="var(--serie-1)" strokeWidth={2} strokeDasharray="6 4" />
                  <text className="fuerte halo" x={g.ancho - g.der - 4} y={g.Y(limite) - 9} textAnchor="end">límite 2/η = {num(limite, 1)}</text>
                  <path d={trazo(c.curvatura.map((v, j) => [g.X(j * borde.cada), g.Y(v)]))} fill="none" stroke="var(--serie-3)" strokeOpacity={0.3} strokeWidth={2} />
                  <path d={trazo(c.curvatura.slice(0, k + 1).map((v, j) => [g.X(j * borde.cada), g.Y(v)]))} fill="none" stroke="var(--serie-3)" strokeWidth={2.75} strokeLinejoin="round" />
                  <Punto x={g.X(k * borde.cada)} y={g.Y(c.curvatura[k])} r={6} color="var(--serie-3)" />
                </>
              )}
            </Grafico>
          </div>
          <div>
            <p className="panel-titulo">El error de la red <span>entre {sig(c.min[m], 3)} y {sig(c.max[m], 3)}</span></p>
            <Grafico
              x={{ de: 0, a: borde.pasos, titulo: "Pasos de entrenamiento", marcas: [0, 1000, 2000, 3000] }}
              y={{ de: 0.08, a: 1.6, titulo: "Error, escala logarítmica", log: true, marcas: [0.1, 0.2, 0.5, 1], formato: (q) => num(q, 1) }}
              alto={310}
              salto={10}
              describe={`Error de la red con η = ${num(c.tasa, 2)}: baja a la larga, con subidas`}
              lectura={(x) => {
                const i = Math.min(c.min.length - 1, Math.floor(x / borde.tramo));
                return { en: i * borde.tramo, titulo: `Pasos ${num(i * borde.tramo)} a ${num((i + 1) * borde.tramo)}`, filas: [{ nombre: "el más alto", valor: sig(c.max[i], 3) }, { nombre: "el más bajo", valor: sig(c.min[i], 3) }] };
              }}
            >
              {(g) => {
                const banda = (n: number) => `${trazo(c.max.slice(0, n).map((v, j) => [g.X(j * borde.tramo), g.Y(v)]))}L${c.min.slice(0, n).map((v, j) => `${g.X(j * borde.tramo).toFixed(1)} ${g.Y(v).toFixed(1)}`).reverse().join("L")}Z`;
                return (
                  <g clipPath={g.corte}>
                    <path d={banda(c.min.length)} fill="var(--tinta)" fillOpacity={0.3} />
                    <path d={banda(m + 1)} fill="var(--tinta)" fillOpacity={0.75} stroke="var(--tinta)" strokeWidth={1} />
                  </g>
                );
              }}
            </Grafico>
          </div>
        </div>
        <Transporte p={p} dice={`paso ${num(k * borde.cada)}`} salto={250} />
        <p className="texto" style={{ marginTop: 14, fontSize: 16 }}>
          Con η = {num(c.tasa, 2)}, la curvatura final quedó entre {num(Math.min(...razones), 2)} y {num(Math.max(...razones), 2)} veces el límite en las cinco semillas. Llegó entre los pasos {num(Math.min(...llega))} y {num(Math.max(...llega))}.
        </p>
      </div>
    </Figura>
  );
}
