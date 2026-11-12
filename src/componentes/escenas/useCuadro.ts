"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Una animación en loop hecha de cuadros: avanza sola, como un boomerang, sin botones.
 * `duraciones` dice cuántos milisegundos se queda en cada cuadro. Se detiene fuera de la pantalla o si se pausa.
 */
export function useCuadro(duraciones: number[]) {
  const ref = useRef<HTMLElement>(null);
  const [cuadro, setCuadro] = useState(0);
  const [visible, setVisible] = useState(false);
  const [pausado, setPausado] = useState(false);
  const total = duraciones.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observador = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || pausado) return;
    const reloj = setTimeout(() => setCuadro((c) => (c + 1) % total), duraciones[cuadro % total]);
    return () => clearTimeout(reloj);
    // Las duraciones son fijas en cada escena: no hace falta seguirlas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cuadro, visible, pausado, total]);

  return { ref, cuadro: cuadro % total, setCuadro, pausado, setPausado };
}
