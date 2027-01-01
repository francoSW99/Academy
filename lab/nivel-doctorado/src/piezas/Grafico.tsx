import { type KeyboardEvent, type PointerEvent, type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";
import { type Escala, escala, marcas, marcasLog } from "../nucleo/escalas";
import { num, potencia } from "../nucleo/numeros";

export type Eje = { de: number; a: number; titulo: string; /** El título para pantallas angostas. */ corto?: string; log?: boolean; marcas?: number[]; formato?: (v: number) => string; rejilla?: boolean };
export type Marco = { X: Escala; Y: Escala; ancho: number; alto: number; izq: number; der: number; arr: number; aba: number; corte: string };
/** Lo que dice la cruz en un punto del eje x. `en` es el dato más cercano, donde se planta la línea. */
export type Lectura = { en: number; titulo: string; filas: { nombre: string; valor: string; color?: string }[] };

function usarAncho() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [ancho, setAncho] = useState(440);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mide = () => setAncho(Math.max(240, Math.round(el.clientWidth)));
    mide();
    const o = new ResizeObserver(mide);
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return [ref, ancho] as const;
}

const formatoDe = (lista: number[]) => {
  const paso = lista.length > 1 ? Math.abs(lista[1] - lista[0]) : 1;
  const dec = Math.max(0, Math.min(4, -Math.floor(Math.log10(paso) + 1e-9)));
  return (v: number) => num(v, dec);
};

/**
 * El único gráfico de Academy: ejes de verdad con título y unidad, marcas en números redondos, letras del mismo tamaño en el
 * celular y en el computador, y una cruz que lee los valores con el cursor, el dedo o las flechas del teclado.
 */
export function Grafico({ x, y, alto = 290, describe, children, lectura, salto, iguales = false, derecha = 14 }: {
  x: Eje;
  y: Eje;
  alto?: number;
  describe: string;
  children: (g: Marco) => ReactNode;
  lectura?: (x: number) => Lectura | null;
  /** Cuánto se mueve la cruz con cada flecha del teclado. */
  salto?: number;
  /** La misma escala en los dos ejes: un ángulo recto se ve recto. */
  iguales?: boolean;
  derecha?: number;
}) {
  const [ref, ancho] = usarAncho();
  const id = useId();
  const [cruz, setCruz] = useState<number | null>(null);
  const angosto = ancho < 430;
  const arr = 30;
  const aba = 46;
  let my = y.marcas ?? (y.log ? marcasLog(y.de, y.a, (alto - arr - aba) / 34) : marcas(y.de, y.a, (alto - arr - aba) / 46));
  const fy = y.formato ?? (y.log ? potencia : formatoDe(my));
  const ph = alto - arr - aba;
  const dentro = (de: number, a: number) => (v: number) => v >= de - 1e-9 * Math.abs(a - de) && v <= a + 1e-9 * Math.abs(a - de);
  const margen = (lista: number[]) => Math.max(30, Math.ceil(Math.max(...lista.map((v) => fy(v).length)) * 7.7) + 12);
  let izq = margen(my);
  let [xd, xa, yd, ya] = [x.de, x.a, y.de, y.a];
  if (iguales) {
    // La escala la fija el eje más justo; el otro muestra más terreno, y sus marcas pueden pedir más margen.
    const ajusta = () => {
      const pw = ancho - izq - derecha;
      const k = Math.min(pw / (x.a - x.de), ph / (y.a - y.de));
      const cx = (x.a + x.de) / 2;
      const cy = (y.a + y.de) / 2;
      [xd, xa, yd, ya] = [cx - pw / k / 2, cx + pw / k / 2, cy - ph / k / 2, cy + ph / k / 2];
      my = marcas(yd, ya, ph / 46).filter(dentro(yd, ya));
    };
    ajusta();
    if (margen(my) > izq) {
      izq = margen(my);
      ajusta();
    }
  }
  const pw = ancho - izq - derecha;
  my = my.filter(dentro(yd, ya));
  const mx = (x.marcas ?? (x.log ? marcasLog(xd, xa, pw / 64) : marcas(xd, xa, pw / 74))).filter(dentro(xd, xa));
  const fx = x.formato ?? (x.log ? potencia : formatoDe(mx));
  const X = escala(xd, xa, izq, ancho - derecha, x.log);
  const Y = escala(yd, ya, alto - aba, arr, y.log);
  const g: Marco = { X, Y, ancho, alto, izq, der: derecha, arr, aba, corte: `url(#${id}c)` };
  const dato = cruz === null || !lectura ? null : lectura(cruz);
  const mueve = (e: PointerEvent<SVGSVGElement>) => {
    const px = e.clientX - e.currentTarget.getBoundingClientRect().left;
    setCruz(px < izq - 8 || px > ancho - derecha + 8 ? null : Math.min(xa, Math.max(xd, X.inversa(px))));
  };
  const teclas = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (e.key === "Escape") setCruz(null);
    if (!d) return;
    e.preventDefault();
    setCruz((c) => Math.min(xa, Math.max(xd, (c ?? xd) + d * (salto ?? (xa - xd) / 20))));
  };
  const px = dato ? X(dato.en) : 0;
  return (
    <div className="grafico" ref={ref}>
      <svg
        role="img"
        aria-label={describe}
        height={alto}
        viewBox={`0 0 ${ancho} ${alto}`}
        tabIndex={lectura ? 0 : undefined}
        {...(lectura ? { onPointerMove: mueve, onPointerDown: mueve, onPointerLeave: () => setCruz(null), onKeyDown: teclas, onBlur: () => setCruz(null) } : {})}
      >
        <clipPath id={`${id}c`}>
          <rect x={izq} y={arr} width={Math.max(0, pw)} height={ph} />
        </clipPath>
        {(y.rejilla ?? true) && my.map((v) => <line key={`h${v}`} className="rejilla" x1={izq} x2={ancho - derecha} y1={Y(v)} y2={Y(v)} />)}
        {x.rejilla && mx.map((v) => <line key={`v${v}`} className="rejilla" y1={arr} y2={alto - aba} x1={X(v)} x2={X(v)} />)}
        <line className="eje" x1={izq} x2={ancho - derecha} y1={alto - aba} y2={alto - aba} />
        {my.map((v) => <text key={v} x={izq - 8} y={Y(v) + 4.5} textAnchor="end">{fy(v)}</text>)}
        {mx.map((v) => <text key={v} x={Math.max(X(v), fx(v).length * 3.9)} y={alto - aba + 19} textAnchor="middle">{fx(v)}</text>)}
        <text className="rotulo" x={0} y={14}>{angosto ? (y.corto ?? y.titulo) : y.titulo}</text>
        <text className="rotulo" x={ancho - derecha} y={alto - 5} textAnchor="end">{angosto ? (x.corto ?? x.titulo) : x.titulo}</text>
        {children(g)}
        {dato && <line className="cruz" x1={px} x2={px} y1={arr} y2={alto - aba} />}
      </svg>
      {dato && (
        <div className="lectura-cruz" style={px > ancho / 2 ? { right: ancho - px + 12 } : { left: px + 12 }}>
          <p>{dato.titulo}</p>
          <ul>
            {dato.filas.map((f) => (
              <li key={f.nombre}>
                {f.color && <i style={{ background: f.color }} />}
                <strong>{f.valor}</strong> {f.nombre}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Un punto con su anillo del color del fondo, para que se lea aunque cruce una línea. */
export const Punto = ({ x, y, r = 6, color }: { x: number; y: number; r?: number; color: string }) => (
  <circle cx={x} cy={y} r={r} fill={color} stroke="var(--superficie)" strokeWidth={2} />
);

export function Tabla({ cabeza, filas, titulo }: { cabeza: ReactNode[]; filas: ReactNode[][]; titulo?: string }) {
  return (
    <div className="tabla-caja">
      <table>
        {titulo && <caption className="oculto-visual">{titulo}</caption>}
        <thead>
          <tr>{cabeza.map((c, i) => <th key={i} scope="col" className={i ? "n" : undefined}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {filas.map((f, i) => (
            <tr key={i}>{f.map((c, j) => <td key={j} className={j ? "n" : undefined}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Una figura numerada: título que dice lo que se ve, pie con el dato y su fuente, y los números en tabla. */
export function Figura({ n, titulo, pie, tabla, children }: { n: number; titulo: string; pie: ReactNode; tabla?: ReactNode; children: ReactNode }) {
  return (
    <figure className="figura glass-card" id={`figura-${n}`} aria-labelledby={`figura-${n}-t`}>
      <div className="figura-cabeza">
        <span className="figura-numero">Figura {n}</span>
        <span className="figura-titulo" id={`figura-${n}-t`}>{titulo}</span>
      </div>
      {children}
      <figcaption className="figura-pie">{pie}</figcaption>
      {tabla && (
        <details className="tabla">
          <summary>Ver los números en tabla</summary>
          {tabla}
        </details>
      )}
    </figure>
  );
}
