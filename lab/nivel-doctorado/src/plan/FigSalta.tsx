import { ETAPAS, Curvas } from "../figuras/FigValle";
import { type Resumen, valle } from "../nucleo/descenso";
import { acota, fase, mezcla } from "../nucleo/escalas";
import { num } from "../nucleo/numeros";
import { Grafico, Punto } from "../piezas/Grafico";
import { Transporte, usarPelicula } from "../piezas/pelicula";
import { Vista } from "./Vista";

const ORDEN = [0, 1, 2, 0];
const en = (r: Resumen, etapa: number) => valle(r, acota(etapa, 0, 1), acota(etapa - 1, 0, 1));

/** El mismo cambio contado de dos formas: de golpe, como hoy, y calculando cada cuadro del medio. */
export function FigSalta({ r }: { r: Resumen }) {
  const p = usarPelicula(3, 1 / 1.5, true, 2);
  const k = Math.min(2, Math.floor(p.t + 1e-9));
  const u = p.t - k;
  const golpe = ORDEN[u < 0.55 ? k : k + 1];
  const suave = mezcla(ORDEN[k], ORDEN[k + 1], fase(u, 0.15, 0.95));
  const lado = (titulo: string, etapa: number) => {
    const v = en(r, etapa);
    return (
      <div>
        <p className="panel-titulo">{titulo} <span>κ = {num(v.kappa, 1)}</span></p>
        <Grafico
          x={{ de: -118, a: 118, titulo: "Lo que le falta a b (miles de USD)", corto: "Lo que le falta a b" }}
          y={{ de: -78, a: 78, titulo: "Lo que le falta a w" }}
          alto={300}
          iguales
          describe={`${titulo}: valle del error con κ = ${num(v.kappa, 1)}`}
        >
          {(g) => (
            <>
              <Curvas v={v} g={g} niveles={8} tope={21000} />
              <Punto x={g.X(0)} y={g.Y(0)} r={4.5} color="var(--tenue)" />
              <Punto x={g.X(v.e0[0])} y={g.Y(v.e0[1])} r={7} color="var(--tinta)" />
            </>
          )}
        </Grafico>
      </div>
    );
  };
  return (
    <Vista
      etiqueta="Compara"
      titulo="Qué le hace al error estandarizar los datos"
      pie={<><b>Cómo leerla:</b> cada curva une rectas con el mismo error; el punto grande es la recta de partida. Los dos lados usan los mismos 20.640 distritos y el mismo reloj.</>}
    >
      <div ref={p.caja}>
        <div className="paneles dos">
          {lado("Salta", golpe)}
          {lado("Se mueve", suave)}
        </div>
        <Transporte p={p} dice={ETAPAS[golpe].corto} />
      </div>
    </Vista>
  );
}
