/**
 * Dibujos esquemáticos de las tareas de ML: puntos en un plano, antes y después de que el modelo responda.
 * No son datos reales: muestran la forma del problema, como las figuras 1-5 a 1-9 de Géron (2025).
 */
export type Tarea = "clasificacion" | "regresion" | "clustering" | "anomalias";

type P = readonly [number, number];
const A: P[] = [[60, 60], [85, 45], [100, 80], [75, 95], [120, 55], [110, 105], [50, 90]];
const B: P[] = [[210, 120], [240, 150], [260, 115], [225, 165], [275, 150], [195, 155], [250, 90]];
const C: P[] = [[150, 150], [175, 170], [130, 172], [160, 185], [185, 148]];
const TENDENCIA: P[] = [[40, 158], [65, 140], [90, 146], [115, 120], [140, 124], [165, 98], [190, 104], [230, 72], [255, 78], [285, 50]];
const NORMALES: P[] = [[120, 110], [140, 95], [150, 125], [165, 105], [135, 130], [175, 120], [155, 88], [125, 90], [185, 100], [160, 140]];
const RARO: P = [278, 42];
const GRIS = "var(--tenue)";
const AZUL = "var(--acento)";
const NARANJA = "var(--marca-grande)";
const VERDE = "var(--verdadero)";
/** La recta que resume la tendencia: y = 172 − 0,43 x. */
const recta = (x: number) => 172 - 0.43 * x;

export function Nube({ tarea, resuelto, etiqueta }: { tarea: Tarea; resuelto: boolean; etiqueta: string }) {
  const punto = (p: P, color: string, k: number | string) => <circle key={k} cx={p[0]} cy={p[1]} r="7" fill={color} className="mueve" />;
  return (
    <svg viewBox="0 0 320 210" role="img" aria-label={etiqueta} className="w-full max-w-[420px] self-center">
      <rect x="1" y="1" width="318" height="208" rx="14" fill="none" stroke="var(--borde)" />
      {tarea === "clasificacion" && (
        <>
          <line x1="190" y1="14" x2="128" y2="196" stroke="var(--borde-fuerte)" strokeWidth="2" strokeDasharray="6 6" />
          {A.map((p, k) => punto(p, AZUL, `a${k}`))}
          {B.map((p, k) => punto(p, NARANJA, `b${k}`))}
          <circle cx="148" cy="100" r="10" fill={resuelto ? AZUL : "none"} stroke={resuelto ? AZUL : "var(--tinta)"} strokeWidth="2.5" strokeDasharray={resuelto ? "0" : "4 3"} className="mueve" />
          {!resuelto && (
            <text x="148" y="105.5" textAnchor="middle" fontSize="14" fill="var(--tinta)">
              ?
            </text>
          )}
        </>
      )}
      {tarea === "regresion" && (
        <>
          {TENDENCIA.map((p, k) => punto(p, "var(--tinta-2)", k))}
          <line x1="25" y1={recta(25)} x2="300" y2={recta(300)} stroke={AZUL} strokeWidth="3" strokeLinecap="round" />
          <line x1="210" y1="196" x2="210" y2={resuelto ? recta(210) : 196} stroke={NARANJA} strokeWidth="2" strokeDasharray="5 4" className="mueve" />
          <line x1={resuelto ? 14 : 210} y1={recta(210)} x2="210" y2={recta(210)} stroke={NARANJA} strokeWidth="2" strokeDasharray="5 4" opacity={resuelto ? 1 : 0} className="mueve" />
          <circle cx="210" cy={resuelto ? recta(210) : 196} r="9" fill={NARANJA} className="mueve" />
        </>
      )}
      {tarea === "clustering" && (
        <>
          {(
            [
              [86, 76, 62, AZUL],
              [237, 135, 62, NARANJA],
              [160, 166, 44, VERDE],
            ] as const
          ).map(([x, y, r, c]) => (
            <circle key={c} cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth="2" strokeDasharray="5 5" opacity={resuelto ? 0.8 : 0} className="mueve" />
          ))}
          {A.map((p, k) => punto(p, resuelto ? AZUL : GRIS, `a${k}`))}
          {B.map((p, k) => punto(p, resuelto ? NARANJA : GRIS, `b${k}`))}
          {C.map((p, k) => punto(p, resuelto ? VERDE : GRIS, `c${k}`))}
        </>
      )}
      {tarea === "anomalias" && (
        <>
          <circle cx="152" cy="110" r="62" fill="none" stroke={AZUL} strokeWidth="2" strokeDasharray="5 5" opacity={resuelto ? 0.7 : 0} className="mueve" />
          {NORMALES.map((p, k) => punto(p, resuelto ? AZUL : GRIS, k))}
          <circle cx={RARO[0]} cy={RARO[1]} r={resuelto ? 16 : 7} fill="none" stroke="var(--falso)" strokeWidth="2.5" opacity={resuelto ? 1 : 0} className="mueve" />
          {punto(RARO, resuelto ? "var(--falso)" : GRIS, "raro")}
        </>
      )}
    </svg>
  );
}
