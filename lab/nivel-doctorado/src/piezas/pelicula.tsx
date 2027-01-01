import { type RefObject, useEffect, useRef, useState } from "react";
import { acota } from "../nucleo/escalas";

export function usarMovimientoReducido() {
  const [reducido, setReducido] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const cambia = () => setReducido(m.matches);
    m.addEventListener("change", cambia);
    return () => m.removeEventListener("change", cambia);
  }, []);
  return reducido;
}

export type Pelicula = {
  /** El instante, de 0 a `fin`. La figura entera es una función de este número: por eso se puede pausar, arrastrar y probar. */
  t: number;
  fin: number;
  andando: boolean;
  vel: number;
  alternar: () => void;
  ir: (t: number, sigue?: boolean) => void;
  cambiaVel: () => void;
  caja: RefObject<HTMLDivElement | null>;
};

/**
 * Un solo reloj para todas las animaciones: corre en bucle mientras se ve. Con movimiento reducido queda quieto en el resultado,
 * que es el final salvo que la figura diga otra cosa.
 */
export function usarPelicula(fin: number, porSegundo: number, auto = true, resultado = fin): Pelicula {
  const reducido = usarMovimientoReducido();
  const [t, setT] = useState(reducido ? resultado : 0);
  const [quiere, setQuiere] = useState(auto && !reducido);
  const [visible, setVisible] = useState(false);
  const [vel, setVel] = useState(1);
  const caja = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!caja.current) return;
    const o = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    o.observe(caja.current);
    return () => o.disconnect();
  }, []);
  const andando = quiere && visible;
  useEffect(() => {
    if (!andando) return;
    let id = 0;
    let antes = performance.now();
    const cuadro = (ahora: number) => {
      // El primer cuadro puede traer una hora anterior a la de partida: nunca se retrocede.
      const dt = acota((ahora - antes) / 1000, 0, 0.1);
      antes = ahora;
      setT((v) => {
        const sigue = v + dt * porSegundo * vel;
        return sigue >= fin ? 0 : sigue;
      });
      id = requestAnimationFrame(cuadro);
    };
    id = requestAnimationFrame(cuadro);
    return () => cancelAnimationFrame(id);
  }, [andando, fin, porSegundo, vel]);
  return {
    t: Math.min(t, fin),
    fin,
    andando: quiere,
    vel,
    alternar: () => setQuiere((q) => !q),
    ir: (v, sigue = false) => {
      if (!sigue) setQuiere(false);
      setT(acota(v, 0, fin));
    },
    cambiaVel: () => setVel((v) => (v === 1 ? 2 : v === 2 ? 0.5 : 1)),
    caja,
  };
}

const trazos = { viewBox: "0 0 24 24", width: 18, height: 18, fill: "currentColor", "aria-hidden": true } as const;

/** Tocar, pausar, ir paso a paso, arrastrar y cambiar la velocidad. Igual en todas las figuras. */
export function Transporte({ p, dice, salto = 1 }: { p: Pelicula; dice: string; salto?: number }) {
  const ir = (d: number) => p.ir(d > 0 ? Math.floor(p.t / salto + 1e-6) * salto + salto : Math.ceil(p.t / salto - 1e-6) * salto - salto);
  return (
    <div className="transporte">
      <button type="button" className="pill redonda salta" aria-label="Paso anterior" onClick={() => ir(-1)} disabled={p.t <= 0}>
        <svg {...trazos}><path d="M17 6.5v11L8.5 12zM6 6h2v12H6z" /></svg>
      </button>
      <button type="button" className="pill redonda toca" aria-label={p.andando ? "Pausar la animación" : "Reproducir la animación"} onClick={p.alternar}>
        <svg {...trazos}>{p.andando ? <path d="M7 5.5h3.6v13H7zM13.4 5.5H17v13h-3.6z" /> : <path d="M8 5.2v13.6L19 12z" />}</svg>
      </button>
      <button type="button" className="pill redonda salta" aria-label="Paso siguiente" onClick={() => ir(1)} disabled={p.t >= p.fin}>
        <svg {...trazos}><path d="M7 6.5v11l8.5-5.5zM16 6h2v12h-2z" /></svg>
      </button>
      <input type="range" className="rango" min={0} max={p.fin} step={p.fin / 600} value={p.t} aria-label="Momento de la animación" aria-valuetext={dice} style={{ "--p": `${(100 * p.t) / p.fin}%` } as React.CSSProperties} onChange={(e) => p.ir(Number(e.target.value))} />
      <output>{dice}</output>
      <button type="button" className="pill velocidad salta" aria-label={`Velocidad ${String(p.vel).replace(".", ",")}. Cambiar`} onClick={p.cambiaVel}>
        {String(p.vel).replace(".", ",")}×
      </button>
    </div>
  );
}

/** Lleva un valor hasta otro sin saltar: todo lo que depende de él se recalcula en cada cuadro. */
export function usarViaje(inicial: number, ms = 700): [number, (destino: number, yaMismo?: boolean) => void] {
  const reducido = usarMovimientoReducido();
  const [v, setV] = useState(inicial);
  const ahora = useRef(inicial);
  const id = useRef(0);
  useEffect(() => () => cancelAnimationFrame(id.current), []);
  const ir = (destino: number, yaMismo = false) => {
    cancelAnimationFrame(id.current);
    if (yaMismo || reducido) {
      ahora.current = destino;
      return setV(destino);
    }
    const de = ahora.current;
    const parte = performance.now();
    const cuadro = (t: number) => {
      const u = Math.min(1, (t - parte) / ms);
      const s = u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2;
      ahora.current = u === 1 ? destino : de + (destino - de) * s;
      setV(ahora.current);
      if (u < 1) id.current = requestAnimationFrame(cuadro);
    };
    id.current = requestAnimationFrame(cuadro);
  };
  return [v, ir];
}
