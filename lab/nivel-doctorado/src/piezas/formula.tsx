import { type ReactNode, useEffect, useState } from "react";
import { BLOQUE, LINEA } from "virtual:formulas";

/** Una fórmula se escribe tex`…` en la línea o texB`…` en la suya. Se dibuja al construir la página, no en el navegador. */
export const tex = String.raw;
export const texB = String.raw;

export function M({ children }: { children: string }) {
  const html = LINEA[children];
  if (!html) throw new Error(`Falta dibujar la fórmula ${children}`);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Una ecuación en su propia línea. Con `n` queda numerada y se puede citar con <VerEc>. */
export function Ec({ children, n }: { children: string; n?: string }) {
  const html = BLOQUE[children];
  if (!html) throw new Error(`Falta dibujar la ecuación ${children}`);
  return (
    <div className="ec" id={n ? `ec-${n}` : undefined}>
      <div dangerouslySetInnerHTML={{ __html: html }} tabIndex={-1} />
      {n && <span className="ec-numero">({n})</span>}
    </div>
  );
}

export const Bloque = ({ children }: { children: string }) => <div dangerouslySetInnerHTML={{ __html: BLOQUE[children] }} />;

export type Simbolo = { nombre: string; que: ReactNode };

/** La ficha de un símbolo: aparece al pasar el cursor o al tocarlo, en cualquier fórmula de la página. */
export function Fichas({ simbolos }: { simbolos: Record<string, Simbolo> }) {
  const [abierta, setAbierta] = useState<{ id: string; x: number; y: number; arriba: boolean } | null>(null);
  useEffect(() => {
    let sobre: Element | null = null;
    let antes = { x: -99, y: -99 };
    let toque = antes;
    const muestra = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.("[data-s]") ?? null;
      sobre = el;
      if (!el) return setAbierta(null);
      const c = el.getBoundingClientRect();
      const arriba = c.top > 160;
      setAbierta({ id: el.getAttribute("data-s") ?? "", x: Math.min(Math.max(c.left + c.width / 2, 162), window.innerWidth - 162), y: arriba ? c.top - 8 : c.bottom + 8, arriba });
    };
    // Solo cuenta si el cursor se mueve. Si es la página la que se corre debajo (al bajar, o al sumar una línea a una
    // demostración), la ficha no aparece: taparía justo lo que se está leyendo.
    const mueve = (e: PointerEvent) => {
      const quieto = e.clientX === antes.x && e.clientY === antes.y;
      antes = { x: e.clientX, y: e.clientY };
      if (e.pointerType !== "mouse" || quieto || Math.hypot(antes.x - toque.x, antes.y - toque.y) < 8) return;
      if (((e.target as Element | null)?.closest?.("[data-s]") ?? null) !== sobre) muestra(e);
    };
    const baja = (e: PointerEvent) => {
      toque = { x: e.clientX, y: e.clientY };
    };
    const cierra = (e?: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      sobre = null;
      setAbierta(null);
    };
    document.addEventListener("pointermove", mueve);
    document.addEventListener("pointerdown", baja);
    document.addEventListener("click", muestra);
    document.addEventListener("keydown", cierra);
    window.addEventListener("scroll", cierra, { passive: true });
    return () => {
      document.removeEventListener("pointermove", mueve);
      document.removeEventListener("pointerdown", baja);
      document.removeEventListener("click", muestra);
      document.removeEventListener("keydown", cierra);
      window.removeEventListener("scroll", cierra);
    };
  }, []);
  const s = abierta && simbolos[abierta.id];
  if (!abierta || !s) return null;
  return (
    <div className="ficha" role="status" style={{ left: abierta.x, top: abierta.y, transform: `translate(-50%, ${abierta.arriba ? "-100%" : "0"})` }}>
      <b>{s.nombre}</b>
      <span>{s.que}</span>
    </div>
  );
}
