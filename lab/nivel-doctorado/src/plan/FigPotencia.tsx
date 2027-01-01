import { useState } from "react";
import datos from "../../datos/potencia.json";
import { trazo } from "../nucleo/escalas";
import { num } from "../nucleo/numeros";
import { Grafico, Punto, Tabla } from "../piezas/Grafico";
import { Transporte, usarPelicula } from "../piezas/pelicula";
import { Vista } from "./Vista";

const Z = 1.959963984540054;
const N = datos.casos[0].una.length;
const NOMBRES = ["Sube 2 puntos", "Sube 1 punto", "Sube medio punto", "No sube nada"];

/** La campana acumulada, con la aproximación 7.1.26 de Abramowitz y Stegun (error menor que 0,0000002). */
function campana(v: number): number {
  const t = 1 / (1 + 0.3275911 * Math.abs(v) * Math.SQRT1_2);
  const e = 1 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp((-v * v) / 2);
  return 0.5 * (1 + Math.sign(v) * e);
}
/** La probabilidad de detectar una mejora con n personas por grupo: la fórmula de la prueba z de dos proporciones. */
export function potencia(p: number, q: number, n: number): number {
  const m = (p + q) / 2;
  const a = Math.sqrt((2 * m * (1 - m)) / n);
  const b = Math.sqrt((p * (1 - p) + q * (1 - q)) / n);
  return campana((q - p - Z * a) / b) + campana((-(q - p) - Z * a) / b);
}

/** Data Science con el mismo molde: la fórmula dibuja la curva y 20.000 experimentos simulados caen encima. */
export function FigPotencia() {
  const [cual, setCual] = useState(1);
  const c = datos.casos[cual];
  const p = usarPelicula(N, N / 4.2);
  const k = Math.min(N, Math.floor(p.t + 1e-9));
  const de = (i: number) => (i + 1) * datos.salto;
  const nula = c.mejora === 0;
  const dice = (v: number) => `${num(100 * v, v < 0.1 ? 1 : 0)} %`;
  const tope = datos.salto * N;
  return (
    <Vista
      etiqueta="Data Science"
      titulo="Cuánta gente necesita un experimento A/B"
      pie={
        <>
          <b>Datos simulados:</b> {num(datos.experimentos)} experimentos por caso. Hoy compra el 10&nbsp;%. Cada experimento se mira con una prueba de dos proporciones al 5&nbsp;%.
        </>
      }
      tabla={
        <Tabla
          titulo="Personas por grupo que hacen falta para detectar la mejora 8 de cada 10 veces"
          cabeza={["Mejora real", "Fórmula", "Regla 16·p(1−p)/Δ²", "Mirando siempre, al llegar a 30.000"]}
          filas={datos.casos.map((q, i) => [NOMBRES[i], q.falta ? num(q.falta) : "no aplica", q.regla ? num(q.regla) : "no aplica", dice(q.siempre[N - 1])])}
        />
      }
    >
      <div ref={p.caja}>
        <div className="fila-controles" style={{ marginTop: 14 }}>
          <div className="segmentado envuelve" role="group" aria-label="Cuánto mejora de verdad la versión B">
            {NOMBRES.map((t, i) => <button key={t} type="button" aria-pressed={cual === i} onClick={() => { setCual(i); p.ir(0, true); }}>{t}</button>)}
          </div>
        </div>
        <div className="paneles ancho-izq">
          <div>
            <p className="panel-titulo">Experimentos que salen significativos <span>{num(k * datos.salto)} por grupo</span></p>
            <Grafico
              x={{ de: 0, a: tope, titulo: "Personas por grupo", marcas: [0, 10000, 20000, 30000] }}
              y={{ de: 0, a: 1, titulo: "De cada 100 experimentos", marcas: [0, 0.2, 0.4, 0.6, 0.8, 1], formato: (v) => num(100 * v) }}
              alto={290}
              salto={datos.salto}
              describe={`Parte de los experimentos que sale significativa según las personas por grupo. ${NOMBRES[cual]}`}
              lectura={(x) => {
                const i = Math.min(N - 1, Math.max(0, Math.round(x / datos.salto) - 1));
                return { en: de(i), titulo: `${num(de(i))} por grupo`, filas: [{ nombre: "una mirada", valor: dice(c.una[i]), color: "var(--tinta)" }, { nombre: "mirando siempre", valor: dice(c.siempre[i]), color: "var(--serie-2)" }, { nombre: "según la fórmula", valor: dice(potencia(datos.base, datos.base + c.mejora, de(i))) }] };
              }}
            >
              {(g) => (
                <>
                  {!nula && <line className="eje" x1={g.X(0)} x2={g.X(tope)} y1={g.Y(0.8)} y2={g.Y(0.8)} />}
                  <path className="referencia" d={trazo(Array.from({ length: 121 }, (_, i) => [g.X(Math.max(20, (i * tope) / 120)), g.Y(potencia(datos.base, datos.base + c.mejora, Math.max(20, (i * tope) / 120)))]))} />
                  <path d={trazo(c.siempre.slice(0, k).map((v, i) => [g.X(de(i)), g.Y(v)]))} fill="none" stroke="var(--serie-2)" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
                  {c.una.slice(0, k).map((v, i) => <circle key={i} cx={g.X(de(i))} cy={g.Y(v)} r={4} fill="var(--tinta)" />)}
                  {c.falta && c.falta < tope && (
                    <g>
                      <line className="optimo" x1={g.X(c.falta)} x2={g.X(c.falta)} y1={g.Y(0.8)} y2={g.alto - g.aba} />
                      <Punto x={g.X(c.falta)} y={g.Y(0.8)} color="var(--serie-1)" />
                      <text className="rotulo halo" x={g.X(c.falta) + 10} y={g.Y(0.8) + 22}>{num(c.falta)}</text>
                    </g>
                  )}
                </>
              )}
            </Grafico>
            <ul className="leyenda">
              <li><i className="punto" style={{ background: "var(--tinta)" }} />una sola mirada</li>
              <li><i className="rayas" style={{ borderColor: "var(--tenue)" }} />la fórmula</li>
              <li><i style={{ borderColor: "var(--serie-2)", borderTopWidth: 3 }} />mirar cada 1.000 y parar</li>
            </ul>
          </div>
          <div>
            <p className="regimen">{nula ? "Mirar siempre inventa mejoras." : c.falta && c.falta <= tope ? `${num(c.falta)} personas por grupo.` : "30.000 no alcanzan."}</p>
            <p style={{ color: "var(--tinta-2)", fontSize: 16, maxWidth: "46ch" }}>
              {nula
                ? `La versión B es igual a la A. Con una mirada te equivocas 5 de cada 100 veces; si miras cada 1.000 personas y paras, ${num(100 * c.siempre[N - 1])} de cada 100.`
                : c.falta && c.falta <= tope
                  ? `Con esa cantidad detectas la mejora 8 de cada 10 veces. Con 2.000 por grupo, solo ${num(100 * c.una[1])} de cada 100.`
                  : `Detectar medio punto pide ${num(c.falta ?? 0)} personas por grupo. Con la mitad de la mejora, hace falta casi cuatro veces la gente.`}
            </p>
            <dl className="lecturas" style={{ marginTop: 12 }}>
              <div><dt>Con 10.000 por grupo la ves</dt><dd>{dice(c.una[9])}</dd></div>
              <div><dt>La fórmula dice</dt><dd>{dice(potencia(datos.base, datos.base + c.mejora, 10000))}</dd></div>
              {c.regla && <div><dt>Regla rápida, 16·p(1−p) ÷ Δ²</dt><dd>{num(c.regla)}</dd></div>}
            </dl>
          </div>
        </div>
        <Transporte p={p} dice={`${num(k * datos.salto)}`} />
      </div>
    </Vista>
  );
}
