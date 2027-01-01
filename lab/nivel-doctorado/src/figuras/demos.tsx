import { useMemo } from "react";
import { camino1, error1, pendiente1, pisoSgd, type Resumen, valle } from "../nucleo/descenso";
import { trazo } from "../nucleo/escalas";
import { num } from "../nucleo/numeros";
import { Grafico, Punto } from "../piezas/Grafico";
import { trazaRuido } from "./FigRuido";

/** La figura del teorema 1: cada línea de la demostración agrega lo que dice. */
export function DemoUno({ r, paso }: { r: Resumen; paso: number }) {
  const eta = 0.05;
  const w0 = 5;
  const camino = useMemo(() => camino1(r, w0, eta, 7), [r]);
  if (paso === 4)
    return (
      <>
        <p className="panel-titulo">Solo entre 0 y 2 el factor queda bajo 1</p>
        <Grafico x={{ de: 0, a: 2.5, titulo: "η · λ", marcas: [0, 0.5, 1, 1.5, 2, 2.5] }} y={{ de: 0, a: 1.5, titulo: "Factor |1 − ηλ|", marcas: [0, 0.5, 1, 1.5] }} alto={270} describe="El factor según η por λ: menor que 1 entre 0 y 2">
          {(g) => (
            <>
              <rect x={g.X(0)} y={g.Y(1)} width={g.X(2) - g.X(0)} height={g.Y(0) - g.Y(1)} fill="var(--serie-1)" fillOpacity={0.14} />
              <line className="referencia" x1={g.X(0)} x2={g.X(2.5)} y1={g.Y(1)} y2={g.Y(1)} />
              <path d={trazo([[g.X(0), g.Y(1)], [g.X(1), g.Y(0)], [g.X(2.5), g.Y(1.5)]])} fill="none" stroke="var(--tinta)" strokeWidth={2.5} strokeLinejoin="round" />
              <Punto x={g.X(0)} y={g.Y(1)} color="var(--falso)" />
              <Punto x={g.X(2)} y={g.Y(1)} color="var(--falso)" />
              <text className="rotulo halo" x={g.X(1)} y={g.Y(0.62)} textAnchor="middle">aquí converge</text>
            </>
          )}
        </Grafico>
      </>
    );
  if (paso === 3)
    return (
      <>
        <p className="panel-titulo">Cada paso deja el 64 % de la distancia</p>
        <Grafico x={{ de: -49, a: 4, titulo: "Distancia al mínimo, e", marcas: [-40, -30, -20, -10, 0] }} y={{ de: 7.6, a: -0.6, titulo: "Paso t", marcas: [0, 1, 2, 3, 4, 5, 6, 7], rejilla: false }} alto={290} describe="La distancia por paso: cada barra mide 0,64 veces la anterior">
          {(g) => (
            <>
              <line x1={g.X(0)} x2={g.X(0)} y1={g.arr} y2={g.alto - g.aba} className="optimo" />
              {camino.map((w, t) => (
                <g key={t}>
                  <line x1={g.X(0)} x2={g.X(w - r.w)} y1={g.Y(t)} y2={g.Y(t)} stroke="var(--tinta)" strokeWidth={9} strokeOpacity={0.9 - 0.07 * t} />
                  <text className="halo" x={g.X(w - r.w) - 7} y={g.Y(t) + 4.5} textAnchor="end">{num(w - r.w, 1)}</text>
                </g>
              ))}
            </>
          )}
        </Grafico>
      </>
    );
  const J0 = error1(r, w0);
  const w1 = camino[1];
  const pend = pendiente1(r, w0);
  const curva = Array.from({ length: 91 }, (_, i) => -5 + i);
  return (
    <>
      <p className="panel-titulo">{["El error es una parábola", "Su pendiente crece con la distancia", "El paso se come una parte de la distancia"][paso]}</p>
      <Grafico x={{ de: -5, a: 85, titulo: "Peso w", marcas: [0, 20, 40, 60, 80] }} y={{ de: 5800, a: 14600, titulo: "Error J(w)", marcas: [6000, 8000, 10000, 12000, 14000] }} alto={290} describe="La parábola del error con la distancia al mínimo, la pendiente y el paso">
        {(g) => {
          const yB = g.Y(6400);
          return (
            <>
              <path d={trazo(curva.map((v) => [g.X(v), g.Y(error1(r, v))]))} fill="none" stroke="var(--linea)" strokeWidth={2} clipPath={g.corte} />
              <line x1={g.X(r.w)} x2={g.X(r.w)} y1={g.Y(r.ecm)} y2={g.alto - g.aba} className="optimo" />
              <line x1={g.X(w0)} x2={g.X(w0)} y1={g.Y(J0)} y2={yB} className="referencia" />
              {paso === 1 && <line x1={g.X(w0 - 8)} y1={g.Y(J0 - 8 * pend)} x2={g.X(w0 + 17)} y2={g.Y(J0 + 17 * pend)} stroke="var(--serie-2)" strokeWidth={3} strokeLinecap="round" clipPath={g.corte} />}
              {paso === 1 && <text className="rotulo halo" x={g.X(w0) + 16} y={g.Y(J0) + 2}>J′ = λ · e = {num(pend, 1)}</text>}
              {paso < 2 ? (
                <>
                  <line x1={g.X(w0)} x2={g.X(r.w)} y1={yB} y2={yB} stroke="var(--tinta)" strokeWidth={4} />
                  <text className="fuerte halo" x={(g.X(w0) + g.X(r.w)) / 2} y={yB - 10} textAnchor="middle">e = {num(w0 - r.w, 1)}</text>
                </>
              ) : (
                <>
                  <line x1={g.X(w0)} x2={g.X(w1)} y1={yB} y2={yB} stroke="var(--serie-1)" strokeWidth={4} />
                  <line x1={g.X(w1)} x2={g.X(r.w)} y1={yB} y2={yB} stroke="var(--tinta)" strokeWidth={4} />
                  <line x1={g.X(w1)} x2={g.X(w1)} y1={g.Y(error1(r, w1))} y2={yB} className="referencia" />
                  <text className="fuerte halo" x={(g.X(w0) + g.X(w1)) / 2} y={yB - 10} textAnchor="middle">−36 %</text>
                  <text className="fuerte halo" x={(g.X(w1) + g.X(r.w)) / 2 + 4} y={yB - 10} textAnchor="middle">64 %</text>
                  <Punto x={g.X(w1)} y={g.Y(error1(r, w1))} color="var(--tinta)" />
                </>
              )}
              <Punto x={g.X(w0)} y={g.Y(J0)} color="var(--tinta)" />
            </>
          );
        }}
      </Grafico>
    </>
  );
}

/** La figura del teorema 2: dos direcciones, dos factores, y el mejor compromiso donde se cruzan. */
export function DemoDos({ r, paso }: { r: Resumen; paso: number }) {
  const v = useMemo(() => valle(r, 1, 0), [r]);
  const TOPE = 0.34;
  const f = (l: number) => (h: number) => Math.abs(1 - h * l);
  const fMu = f(v.mu);
  const fL = f(v.L);
  const malla = Array.from({ length: 171 }, (_, i) => (i * TOPE) / 170);
  return (
    <>
      <p className="panel-titulo">{["Cada paso multiplica por I − ηH", "Cada dirección tiene su propio factor", "Manda el factor más grande", "El menor máximo está en el cruce", "Ahí el factor vale (κ − 1) / (κ + 1)"][paso]}</p>
      <Grafico x={{ de: 0, a: TOPE, titulo: "Tasa de aprendizaje η", marcas: [0, 0.1, 0.2, 0.3] }} y={{ de: 0, a: 1.45, titulo: "Factor por paso", marcas: [0, 0.5, 1] }} alto={300} describe="Los factores de la dirección plana y de la empinada según η">
        {(g) => (
          <>
            <line className="referencia" x1={g.izq} x2={g.ancho - g.der} y1={g.Y(1)} y2={g.Y(1)} />
            {paso >= 2 && <path d={trazo(malla.map((h) => [g.X(h), g.Y(Math.max(fMu(h), fL(h)))]))} fill="none" stroke="var(--tinta)" strokeWidth={9} strokeOpacity={0.22} strokeLinejoin="round" />}
            <path d={trazo(malla.map((h) => [g.X(h), g.Y(fMu(h))]))} fill="none" stroke="var(--serie-3)" strokeWidth={paso === 0 ? 1.5 : 2.5} strokeOpacity={paso === 0 ? 0.4 : 1} />
            <path d={trazo(malla.map((h) => [g.X(h), g.Y(fL(h))]))} fill="none" stroke="var(--serie-3)" strokeWidth={paso === 0 ? 1.5 : 2.5} strokeOpacity={paso === 0 ? 0.4 : 1} strokeDasharray="7 4" />
            {paso >= 1 && <text className="rotulo halo" x={g.X(0.335)} y={g.Y(fMu(0.335)) + 22} textAnchor="end">plana, μ = {num(v.mu, 0)}</text>}
            {paso >= 1 && <text className="rotulo halo" x={g.X(0.088)} y={g.Y(0.17)} textAnchor="end">empinada,</text>}
            {paso >= 1 && <text className="rotulo halo" x={g.X(0.088)} y={g.Y(0.17) + 17} textAnchor="end">L = {num(v.L, 2)}</text>}
            {paso >= 3 && (
              <>
                <line className="referencia" x1={g.X(v.etaMejor)} x2={g.X(v.etaMejor)} y1={g.Y(v.tasa)} y2={g.Y(0)} />
                <text className="fuerte halo" x={g.X(v.etaMejor) + 7} y={g.Y(0) - 10}>η* = {num(v.etaMejor, 3)}</text>
                <Punto x={g.X(v.etaMejor)} y={g.Y(v.tasa)} r={7} color="var(--serie-1)" />
              </>
            )}
            {paso >= 4 && (
              <>
                <line className="referencia" x1={g.izq} x2={g.X(v.etaMejor)} y1={g.Y(v.tasa)} y2={g.Y(v.tasa)} />
                <text className="fuerte halo" x={g.X(v.etaMejor)} y={g.Y(v.tasa) - 16} textAnchor="middle">ρ* = {num(v.tasa, 3)}</text>
              </>
            )}
          </>
        )}
      </Grafico>
    </>
  );
}

/** La figura de la proposición 3: el piso contra η, exacto y a primer orden. */
export function DemoPiso({ r, paso }: { r: Resumen; paso: number }) {
  const lotes = [10, 100];
  const exactos = useMemo(() => lotes.map((B) => Array.from({ length: 25 }, (_, i) => 0.002 * 50 ** (i / 24)).map((h): [number, number] => [h, pisoSgd(r, h, B)])), [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const tr = trazaRuido(r);
  return (
    <>
      <p className="panel-titulo">{["El piso sube con η y baja con el lote", "El piso sube con η y baja con el lote", "En el piso, lo que encoge iguala al ruido", "La fórmula corta calza cuando η es chica"][paso]}</p>
      <Grafico
        x={{ de: 0.002, a: 0.1, titulo: "Tasa de aprendizaje η, escala logarítmica", corto: "Tasa η, escala logarítmica", log: true, marcas: [0.002, 0.005, 0.01, 0.02, 0.05, 0.1], formato: (h) => num(h, 3, false) }}
        y={{ de: 0.5, a: 2000, titulo: "Piso, en (miles de USD)²", log: true, marcas: [1, 10, 100, 1000], formato: (q) => num(q) }}
        alto={300}
        describe="El piso del error según η, para lotes de 10 y de 100"
      >
        {(g) => (
          <>
            {exactos.map((e, i) => (
              <g key={i}>
                {paso >= 3 && <path className="referencia" d={trazo([0.002, 0.1].map((h) => [g.X(h), g.Y((h * tr) / (4 * lotes[i]))]))} />}
                <path d={trazo(e.map(([h, q]) => [g.X(h), g.Y(q)]))} fill="none" stroke="var(--tinta)" strokeWidth={2.5} strokeOpacity={paso >= 2 ? 1 : 0.5} />
                <text className="rotulo halo" x={g.X(0.0135)} y={g.Y((0.0135 * tr) / (4 * lotes[i])) - 14} textAnchor="end">lotes de {lotes[i]}</text>
              </g>
            ))}
          </>
        )}
      </Grafico>
      <ul className="leyenda">
        <li><i style={{ borderColor: "var(--tinta)" }} />exacto</li>
        {paso >= 3 && <li><i className="rayas" style={{ borderColor: "var(--tenue)" }} />η · tr(C) / 4B</li>}
      </ul>
    </>
  );
}
