"use client";

import { useState } from "react";
import { textos, type Idioma } from "@/lib/idiomas";
import type { Pregunta } from "@/ruta/tipos";

/** Una pregunta corta después de la explicación: eliges y ves al tiro por qué sí o por qué no. */
export function Comprueba({ pregunta, lang }: { pregunta: Pregunta; lang: Idioma }) {
  const t = textos(lang).leccion;
  const [elegida, setElegida] = useState<number | null>(null);
  const o = elegida === null ? null : pregunta.opciones[elegida];
  return (
    <div className="glass-card flex max-w-[68ch] flex-col gap-3 p-[clamp(16px,2.2vw,24px)]">
      <span className="text-[12.5px] font-medium tracking-[0.05em] text-marca-texto uppercase">{t.comprueba}</span>
      <p className="text-[18px] leading-snug font-medium text-pretty">{pregunta.pregunta}</p>
      <div className="flex flex-wrap gap-2">
        {pregunta.opciones.map((x, k) => (
          <button key={x.texto} type="button" aria-pressed={k === elegida} onClick={() => setElegida(k)} className="glass-pill min-h-11 px-4 text-[15px]">
            {x.texto}
          </button>
        ))}
      </div>
      <p aria-live="polite" className={`text-[15.5px] leading-relaxed text-pretty ${o ? (o.correcta ? "text-verdadero-texto" : "text-falso-texto") : "text-tenue"}`}>
        {o ? `${o.correcta ? t.correcto : t.incorrecto} ${o.porque}` : t.elige}
      </p>
    </div>
  );
}
