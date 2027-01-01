import { useMemo, useState } from "react";
import { camino2, type Par, pasosHasta, pasosTeoria, type Resumen, valle, type Valle } from "../nucleo/descenso";
import { acota, fase, mezcla, trazo } from "../nucleo/escalas";
import { num, sig } from "../nucleo/numeros";
import { Figura, Grafico, type Marco, Punto, Tabla } from "../piezas/Grafico";
import { Transporte, usarPelicula, usarViaje } from "../piezas/pelicula";

const PASOS = 60;
/** Cuánto dura cada corrida: lo que tarda en dejar de verse movimiento. Así el bucle no tiene pausas. */
const DURA = [60, 24, 5];
const RITMO = [8, 4, 1.6];
export const ETAPAS = [
  { nombre: "Tal cual", corto: "tal cual" },
  { nombre: "Centrado", corto: "centrado" },
  { nombre: "Estandarizado", corto: "estandarizado" },
];
const valleEn = (r: Resumen, etapa: number) => valle(r, acota(etapa, 0, 1), acota(etapa - 1, 0, 1));

/** Las curvas de igual error de un valle: elipses exactas, con ejes en las direcciones propias. */
export function Curvas({ v, g, niveles, tope }: { v: Valle; g: Marco; niveles: number; tope: number }) {
  return (
    <g clipPath={g.corte}>
      {Array.from({ length: niveles }, (_, i) => {
        const c = tope * ((i + 1) / niveles) ** 2;
        const a = Math.sqrt((2 * c) / v.mu);
        const b = Math.sqrt((2 * c) / v.L);
        const d = trazo(Array.from({ length: 97 }, (_, j) => {
          const t = (j * Math.PI) / 48;
          const x = a * Math.cos(t);
          const y = b * Math.sin(t);
          return [g.X(x * v.qMu[0] + y * v.qL[0]), g.Y(x * v.qMu[1] + y * v.qL[1])];
        }));
        return <path key={i} d={d} fill="var(--densidad)" fillOpacity={0.035} stroke="var(--densidad)" strokeOpacity={0.5 - 0.035 * i} strokeWidth={1} />;
      })}
    </g>
  );
}

export function FigValle({ r }: { r: Resumen }) {
  const [elegida, setElegida] = useState(0);
  const [etapa, viaja] = usarViaje(0, 1100);
  const p = usarPelicula(DURA[elegida], RITMO[elegida]);
  const v = useMemo(() => valleEn(r, etapa), [r, etapa]);
  const camino = useMemo(() => camino2(v.H, v.e0, v.etaMejor, PASOS), [v]);
  const fijos = useMemo(
    () =>
      ETAPAS.map((_, i) => {
        const q = valleEn(r, i);
        const c = camino2(q.H, q.e0, q.etaMejor, PASOS);
        const n0 = Math.hypot(...q.e0);
        return { v: q, resto: c.map((e) => Math.hypot(...e) / n0), medido: pasosHasta(q.H, q.e0, q.etaMejor, 0.01), teoria: pasosTeoria(q.tasa, 0.01) };
      }),
    [r],
  );
  const k = Math.min(p.fin - 1, Math.floor(p.t + 1e-9));
  const u = fase(p.t - k, 0, 1);
  const e: Par = [mezcla(camino[k][0], camino[k + 1][0], u), mezcla(camino[k][1], camino[k + 1][1], u)];
  const elige = (i: number) => {
    setElegida(i);
    viaja(i);
    p.ir(0, true);
  };
  const semi = Math.sqrt(2 * 2600);
  return (
    <Figura
      n={3}
      titulo="El mismo modelo en tres valles"
      pie={
        <>
          <b>Cómo leerla:</b> cada curva une rectas con el mismo error, y el centro es el mínimo. Las tres corridas parten de la misma recta y usan su mejor η.
          Centrar resta el promedio del ingreso; estandarizar además lo divide por su desviación. Las predicciones finales son idénticas.
        </>
      }
      tabla={
        <Tabla
          titulo="Teoría y medición en cada valle"
          cabeza={["Ingreso", "μ", "L", "κ", "η*", "Factor", "Pasos al 1 %: teorema", "Pasos: medidos"]}
          filas={fijos.map((f, i) => [ETAPAS[i].nombre, num(f.v.mu, 3), num(f.v.L, 3), num(f.v.kappa, 1), num(f.v.etaMejor, 3), num(f.v.tasa, 3), num(f.teoria), num(f.medido)])}
        />
      }
    >
      <div ref={p.caja}>
        <div className="fila-controles" style={{ marginTop: 14 }}>
          <div className="segmentado" role="group" aria-label="Cómo entra el ingreso al modelo">
            {ETAPAS.map((q, i) => <button key={q.nombre} type="button" aria-pressed={elegida === i} onClick={() => elige(i)}>{q.nombre}</button>)}
          </div>
        </div>
        <div className="paneles ancho-izq">
          <div>
            <p className="panel-titulo">El valle del error <span>κ = {num(v.kappa, 1)}</span></p>
            <Grafico
              x={{ de: -132, a: 132, titulo: "Lo que le falta a b (miles de USD)" }}
              y={{ de: -84, a: 84, titulo: "Lo que le falta a w" }}
              alto={356}
              iguales
              describe={`Valle del error con κ = ${num(v.kappa, 1)}. Paso ${k + 1} de ${p.fin}`}
            >
              {(g) => (
                <>
                  <Curvas v={v} g={g} niveles={9} tope={26000} />
                  <g clipPath={g.corte}>
                    {([[v.qMu, v.mu], [v.qL, v.L]] as const).map(([q, l], i) => {
                      const s = semi / Math.sqrt(l);
                      return <line key={i} x1={g.X(-q[0] * s)} y1={g.Y(-q[1] * s)} x2={g.X(q[0] * s)} y2={g.Y(q[1] * s)} stroke="var(--serie-3)" strokeWidth={2} strokeLinecap="round" strokeOpacity={0.95} />;
                    })}
                    <path d={trazo(camino.slice(0, k + 1).map((q) => [g.X(q[0]), g.Y(q[1])]))} fill="none" stroke="var(--tinta)" strokeWidth={elegida ? 1.75 : 1} strokeOpacity={elegida ? 0.7 : 0.34} strokeLinejoin="round" />
                    <path d={trazo([...camino.slice(Math.max(0, k - 2), k + 1), e].map((q) => [g.X(q[0]), g.Y(q[1])]))} fill="none" stroke="var(--tinta)" strokeWidth={2.25} strokeLinejoin="round" strokeLinecap="round" />
                    {camino.slice(Math.max(0, k - 2), k + 1).map((q, i) => <circle key={i} cx={g.X(q[0])} cy={g.Y(q[1])} r={3.5} fill="var(--tinta)" />)}
                    <circle cx={g.X(v.e0[0])} cy={g.Y(v.e0[1])} r={5} fill="none" stroke="var(--tinta)" strokeWidth={1.5} />
                  </g>
                  <Punto x={g.X(e[0])} y={g.Y(e[1])} r={7} color="var(--tinta)" />
                </>
              )}
            </Grafico>
            <ul className="leyenda">
              <li><i style={{ borderColor: "var(--serie-3)" }} />curvatura: raya corta, la empinada (L); raya larga, la plana (μ)</li>
            </ul>
          </div>
          <div>
            <p className="panel-titulo">Cuánto falta para llegar <span>escala logarítmica</span></p>
            <Grafico
              x={{ de: 0, a: PASOS, titulo: "Pasos dados", marcas: [0, 20, 40, 60] }}
              y={{ de: 1e-6, a: 1, titulo: "Distancia que queda", log: true, marcas: [1e-6, 1e-4, 1e-2, 1], formato: (q) => (q === 1 ? "100 %" : q === 0.01 ? "1 %" : q === 1e-4 ? "0,01 %" : "0,0001 %") }}
              alto={270}
              salto={1}
              describe="Distancia que queda por paso en los tres valles"
              lectura={(x) => {
                const t = Math.round(x);
                return { en: t, titulo: `Paso ${t}`, filas: fijos.map((f, i) => ({ nombre: ETAPAS[i].corto, valor: f.resto[t] < 1e-12 ? "0 %" : `${sig(100 * f.resto[t], 2)} %`, color: elegida === i ? "var(--tinta)" : "var(--tenue)" })) };
              }}
            >
              {(g) => (
                <>
                  <g clipPath={g.corte}>
                    {fijos.map((f, i) => (
                      <g key={i} opacity={elegida === i ? 1 : 0.6}>
                        <path className="referencia" d={trazo(Array.from({ length: PASOS + 1 }, (_, t) => [g.X(t), g.Y(Math.max(1e-30, f.v.tasa ** t))]))} />
                        <path d={trazo((elegida === i ? f.resto.slice(0, k + 2) : f.resto).map((q, t) => [g.X(elegida === i ? Math.min(t, p.t) : t), g.Y(Math.max(1e-30, elegida !== i || t <= p.t ? q : 10 ** mezcla(Math.log10(Math.max(1e-30, f.resto[t - 1])), Math.log10(Math.max(1e-30, q)), p.t - t + 1)))]))} fill="none" stroke={elegida === i ? "var(--tinta)" : "var(--linea)"} strokeWidth={elegida === i ? 3.5 : 2} strokeLinejoin="round" />
                      </g>
                    ))}
                  </g>
                  <text className={`${elegida === 0 ? "fuerte" : "rotulo"} halo`} x={g.X(58)} y={g.Y(0.1)} textAnchor="end">tal cual</text>
                  <text className={`${elegida === 1 ? "fuerte" : "rotulo"} halo`} x={g.X(21.5)} y={g.Y(2.2e-5)}>centrado</text>
                  <text className={`${elegida === 2 ? "fuerte" : "rotulo"} halo`} x={g.X(1.6)} y={g.Y(2.6e-6)}>estandarizado</text>
                </>
              )}
            </Grafico>
            <dl className="lecturas">
              <div><dt>Mejor η para este valle</dt><dd>{num(v.etaMejor, 3)}</dd></div>
              <div><dt>Factor por paso, en el peor caso</dt><dd>{num(v.tasa, 3)}</dd></div>
              <div><dt>Pasos al 1 %, según el teorema 2</dt><dd>{num(fijos[elegida].teoria)}</dd></div>
              <div><dt>Pasos al 1 %, medidos</dt><dd>{num(fijos[elegida].medido)}</dd></div>
            </dl>
          </div>
        </div>
        <Transporte p={p} dice={`paso ${k + 1} de ${p.fin}`} />
      </div>
    </Figura>
  );
}
