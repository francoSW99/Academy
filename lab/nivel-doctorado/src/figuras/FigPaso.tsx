import { useMemo } from "react";
import { camino1, error1, pendiente1, type Resumen } from "../nucleo/descenso";
import { fase, mezcla, trazo } from "../nucleo/escalas";
import { num } from "../nucleo/numeros";
import { M, tex } from "../piezas/formula";
import { Figura, Grafico, type Marco, Punto, Tabla } from "../piezas/Grafico";
import { Transporte, usarPelicula } from "../piezas/pelicula";

const ETA = 0.05;
const PARTE = 5;
const PASOS = 9;
const TECHO = 500;

/** Cuenta los distritos en hexágonos: con 20.640 puntos encima unos de otros, una nube no deja ver dónde hay más. */
export function hexagonos(r: Resumen, g: Marco, radio: number) {
  const dx = radio * Math.sqrt(3);
  const dy = radio * 1.5;
  const celdas = new Map<number, number>();
  for (let i = 0; i < r.n; i++) {
    const px = g.X(r.xc[i] + r.mx);
    const py = g.Y(Math.min(TECHO, r.r[i] + r.my + r.w * r.xc[i]));
    let fila = Math.round(py / dy);
    let col = Math.round(px / dx - (fila & 1) / 2);
    const fy = py / dy - fila;
    if (Math.abs(fy) * 3 > 1) {
      const fx = px / dx - (fila & 1) / 2 - col;
      const col2 = col + (fx < 0 ? -1 : 1) / 2;
      const fila2 = fila + (fy < 0 ? -1 : 1);
      const fx2 = px / dx - (fila & 1) / 2 - col2;
      const fy2 = py / dy - fila2;
      if (fx * fx + fy * fy > fx2 * fx2 + fy2 * fy2) {
        col = col2 + ((fila & 1) ? 1 : -1) / 2;
        fila = fila2;
      }
    }
    const clave = Math.round((col + 64) * 1024 + fila);
    celdas.set(clave, (celdas.get(clave) ?? 0) + 1);
  }
  const mayor = Math.max(...celdas.values());
  const NIVELES = 6;
  const grupos = Array.from({ length: NIVELES }, () => "");
  const punta = Array.from({ length: 6 }, (_, k) => [radio * 0.94 * Math.sin((k * Math.PI) / 3), -radio * 0.94 * Math.cos((k * Math.PI) / 3)]);
  for (const [clave, cuantos] of celdas) {
    const fila = clave % 1024;
    const col = Math.floor(clave / 1024) - 64;
    const cx = (col + (fila & 1) / 2) * dx;
    const cy = fila * dy;
    const nivel = Math.min(NIVELES - 1, Math.floor((Math.log(cuantos) / Math.log(mayor)) * NIVELES));
    grupos[nivel] += `M${punta.map(([a, b]) => `${(cx + a).toFixed(1)} ${(cy + b).toFixed(1)}`).join("L")}Z`;
  }
  return { mayor, grupos };
}

const opacidad = (nivel: number) => 0.1 + nivel * 0.15;

function Densidad({ r, g }: { r: Resumen; g: Marco }) {
  const radio = g.ancho < 380 ? 5.4 : 6.6;
  const { mayor, grupos } = useMemo(() => hexagonos(r, g, radio), [r, g.ancho, g.alto, radio]); // eslint-disable-line react-hooks/exhaustive-deps
  const x0 = g.ancho - g.der - 128;
  return (
    <>
      <g clipPath={g.corte}>{grupos.map((d, i) => <path key={i} d={d} fill="var(--densidad)" fillOpacity={opacidad(i)} />)}</g>
      <g>
        {grupos.map((_, i) => <rect key={i} x={x0 + 24 + i * 11} y={4} width={10} height={10} rx={2} fill="var(--densidad)" fillOpacity={opacidad(i)} />)}
        <text x={x0 + 18} y={14} textAnchor="end">{g.ancho > 420 ? "distritos: 1" : "1"}</text>
        <text x={x0 + 94} y={14}>{num(mayor)}</text>
      </g>
    </>
  );
}

export function FigPaso({ r }: { r: Resumen }) {
  const camino = useMemo(() => camino1(r, PARTE, ETA, PASOS), [r]);
  const p = usarPelicula(PASOS, 1 / 1.5);
  const k = Math.min(PASOS - 1, Math.floor(p.t + 1e-9));
  const u = p.t - k;
  const mide = fase(u, 0, 0.24);
  const salta = fase(u, 0.24, 0.48);
  const mueve = fase(u, 0.48, 0.9);
  const apaga = 1 - fase(u, 0.9, 1);
  const w0 = camino[k];
  const w1 = camino[k + 1];
  const w = mezcla(w0, w1, mueve);
  const pend = pendiente1(r, w0);
  const activa = u < 0.24 ? 2 : u < 0.48 ? 1 : 0;
  const dentro = { de: -4, a: 88 };
  const curva = Array.from({ length: 93 }, (_, i) => dentro.de + i);
  return (
    <Figura
      n={1}
      titulo="Un paso, visto de tres formas a la vez"
      pie={
        <>
          <b>Datos:</b> los 20.640 distritos de California del censo de 1990. El tono cuenta distritos; el censo corta los precios en 500.001 USD.
          Modelo: precio = b + w · (ingreso − promedio), con b en su mejor valor. η = 0,05 y w parte en 5.
        </>
      }
      tabla={
        <Tabla
          titulo="El descenso paso a paso"
          cabeza={["Paso", "w", "Pendiente J′(w)", "Error J(w)"]}
          filas={camino.map((v, i) => [i, num(v, 2), num(pendiente1(r, v), 1), num(error1(r, v), 0)])}
        />
      }
    >
      <div ref={p.caja}>
        <div className="paneles dos">
          <div>
            <p className="panel-titulo">Los datos <span>la recta con w = {num(w, 1)}</span></p>
            <Grafico
              x={{ de: 0, a: 12, titulo: "Ingreso del distrito (decenas de miles de USD)", corto: "Ingreso (decenas de miles de USD)" }}
              y={{ de: 0, a: TECHO, titulo: "Precio (miles de USD)" }}
              describe={`Distritos por ingreso y precio, con la recta de peso ${num(w, 1)}`}
            >
              {(g) => (
                <>
                  <Densidad r={r} g={g} />
                  <g clipPath={g.corte}>
                    <line x1={g.X(0)} y1={g.Y(r.my - r.w * r.mx)} x2={g.X(12)} y2={g.Y(r.my + r.w * (12 - r.mx))} className="optimo" />
                    <line x1={g.X(0)} y1={g.Y(r.my - w * r.mx)} x2={g.X(12)} y2={g.Y(r.my + w * (12 - r.mx))} stroke="var(--superficie)" strokeWidth={6} />
                    <line x1={g.X(0)} y1={g.Y(r.my - w * r.mx)} x2={g.X(12)} y2={g.Y(r.my + w * (12 - r.mx))} stroke="var(--tinta)" strokeWidth={2.5} />
                  </g>
                  <text className="rotulo halo" x={g.X(12)} y={g.Y(g.ancho < 380 ? 315 : 365)} textAnchor="end">la mejor recta</text>
                </>
              )}
            </Grafico>
          </div>
          <div>
            <p className="panel-titulo">El error <span>J(w) = {num(error1(r, w), 0)}</span></p>
            <Grafico
              x={{ ...dentro, titulo: "Peso w (miles de USD por cada 10.000 de ingreso)", corto: "Peso w", marcas: [0, 20, 40, 60, 80] }}
              y={{ de: 6000, a: 16000, titulo: "Error J(w), en (miles de USD)²", marcas: [6000, 8000, 10000, 12000, 14000, 16000] }}
              describe={`El error según el peso. Ahora w vale ${num(w, 1)} y el error ${num(error1(r, w), 0)}`}
            >
              {(g) => {
                const X = g.X;
                const Y = g.Y;
                const largo = 11 * mide;
                const punta = mezcla(w0, w1, salta);
                return (
                  <>
                    <line x1={X(r.w)} x2={X(r.w)} y1={Y(r.ecm)} y2={g.alto - g.aba} className="optimo" />
                    <path d={trazo(curva.map((v) => [X(v), Y(error1(r, v))]))} fill="none" stroke="var(--linea)" strokeWidth={2} clipPath={g.corte} />
                    <text className="rotulo halo" x={X(r.w)} y={Y(r.ecm) - 36} textAnchor="middle">{g.ancho < 430 ? "" : "mínimo, "}w* = {num(r.w, 1)}</text>
                    {camino.slice(0, k + 1).map((v, i) => <circle key={i} cx={X(v)} cy={Y(error1(r, v))} r={3.5} fill="var(--tenue)" />)}
                    <g opacity={apaga}>
                      <line x1={X(w0 - largo)} y1={Y(error1(r, w0) - pend * largo)} x2={X(w0 + largo)} y2={Y(error1(r, w0) + pend * largo)} stroke="var(--serie-2)" strokeWidth={3} strokeLinecap="round" clipPath={g.corte} />
                      {salta > 0.02 && (
                        <>
                          <line x1={X(w0)} y1={Y(error1(r, w0))} x2={X(punta)} y2={Y(error1(r, w0))} stroke="var(--serie-1)" strokeWidth={3} strokeLinecap="round" />
                          <path d={`M${X(punta) + 1} ${Y(error1(r, w0))}l-7 -5v10z`} fill="var(--serie-1)" opacity={Math.abs(X(punta) - X(w0)) > 8 ? 1 : 0} />
                          <line x1={X(punta)} x2={X(punta)} y1={Y(error1(r, w0))} y2={Y(error1(r, punta))} className="referencia" opacity={salta} />
                        </>
                      )}
                    </g>
                    <Punto x={X(w)} y={Y(error1(r, w))} r={7.5} color="var(--tinta)" />
                  </>
                );
              }}
            </Grafico>
          </div>
        </div>
        <div className="viva" role="group" aria-label={`Paso ${k + 1}: ${num(w1, 2)} es ${num(w0, 2)} menos 0,05 por ${num(pend, 1)}`}>
          <span className={activa === 0 ? "activa" : undefined}>
            <M>{tex`w_{t+1}`}</M>
            <span className="valor">{num(w1, 2)}</span>
            <span className="nombre">peso nuevo</span>
          </span>
          <span className="signo"><M>{tex`=`}</M><span className="valor">=</span></span>
          <span>
            <M>{tex`w_t`}</M>
            <span className="valor">{num(w0, 2)}</span>
            <span className="nombre">peso de ahora</span>
          </span>
          <span className="signo"><M>{tex`-`}</M><span className="valor">−</span></span>
          <span className={activa === 1 ? "activa" : undefined}>
            <M>{tex`\tasa`}</M>
            <span className="valor m-tasa">0,05</span>
            <span className="nombre">la eliges tú</span>
          </span>
          <span className="signo"><M>{tex`\cdot`}</M><span className="valor">·</span></span>
          <span className={activa === 2 ? "activa" : undefined}>
            <M>{tex`\pendu{w_t}`}</M>
            <span className="valor m-pend">({num(pend, 1)})</span>
            <span className="nombre">la pendiente</span>
          </span>
        </div>
        <Transporte p={p} dice={`paso ${k + 1} de ${PASOS}`} />
      </div>
    </Figura>
  );
}
