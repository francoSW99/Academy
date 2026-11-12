"use client";

import { ConEnfasis } from "@/componentes/leccion/ConEnfasis";
import { rellenar, textos, type Idioma } from "@/lib/idiomas";

/** El título de una escena. La píldora «Pruébalo» va solo en las que se tocan. */
export function Titulo({ id, titulo, seToca = false, lang }: { id: string; titulo: string; seToca?: boolean; lang: Idioma }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <h3 id={id} className="text-[20px] leading-snug font-medium tracking-[-0.012em]">
        {titulo}
      </h3>
      {seToca && <span className="glass-pill insignia shrink-0 text-marca-texto">{textos(lang).escenas.ahoraTu}</span>}
    </div>
  );
}

/**
 * El pie de una animación en loop: todos sus cuadros en una lista corta, con el actual encendido.
 * La animación va rápida y a compás; el texto queda quieto para leerlo con calma. Tocar una línea detiene el loop ahí.
 */
export function Cuadros({ textosCuadro, cuadro, alElegir, pausado, alPausar, lang }: { textosCuadro: string[]; cuadro: number; alElegir: (c: number) => void; pausado: boolean; alPausar: (p: boolean) => void; lang: Idioma }) {
  const t = textos(lang).escenas.pasos;
  return (
    <div className="flex flex-col gap-1.5">
      <ol className="flex flex-col gap-1">
        {textosCuadro.map((x, k) => (
          <li key={k}>
            <button
              type="button"
              aria-current={k === cuadro}
              onClick={() => {
                alElegir(k);
                alPausar(true);
              }}
              className={`mueve grid w-full grid-cols-[26px_minmax(0,1fr)] items-start gap-x-2 rounded-[10px] px-2 py-1.5 text-left text-[15.5px] leading-snug text-pretty ${k === cuadro ? "bg-suave text-tinta" : "text-tenue"}`}
            >
              <span className={`mueve flex size-6 items-center justify-center rounded-full text-[12.5px] font-medium tabular-nums ${k === cuadro ? "bg-acento text-acento-tinta" : "bg-tinta/[0.08]"}`}>{k + 1}</span>
              <span>
                <ConEnfasis texto={x} />
              </span>
            </button>
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => alPausar(!pausado)} className="min-h-8 self-end text-[13px] text-tenue underline underline-offset-2 hover:text-tinta">
        {pausado ? t.seguir : t.pausar}
      </button>
    </div>
  );
}

/**
 * La parte de abajo de una escena guiada que se toca: en qué paso vas, qué muestra ese paso en una o dos frases,
 * y los botones para avanzar.
 */
export function Pasos({ pasos, paso, alCambiar, lang }: { pasos: { titulo: string; texto: string }[]; paso: number; alCambiar: (p: number) => void; lang: Idioma }) {
  const t = textos(lang).escenas.pasos;
  const ultimo = paso === pasos.length - 1;
  return (
    <div className="flex flex-col gap-3">
      <div aria-live="polite" className="flex min-h-[7.5rem] flex-col gap-1.5 rounded-[14px] border border-acento bg-suave px-4 py-3.5">
        <span className="text-[12.5px] font-medium text-tenue">{rellenar(t.de, { n: paso + 1, total: pasos.length })}</span>
        <span className="text-[18px] leading-snug font-medium tracking-[-0.01em]">{pasos[paso].titulo}</span>
        <p className="max-w-[60ch] text-[15.5px] leading-relaxed text-pretty text-tinta-2">
          <ConEnfasis texto={pasos[paso].texto} />
        </p>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div aria-hidden className="flex gap-1.5">
          {pasos.map((p, k) => (
            <span key={p.titulo} className={`mueve h-1.5 rounded-full ${k === paso ? "w-6 bg-acento" : k < paso ? "w-1.5 bg-acento" : "w-1.5 bg-borde-fuerte"}`} />
          ))}
        </div>
        <div className="flex gap-2">
          {paso > 0 && (
            <button type="button" onClick={() => alCambiar(paso - 1)} className="glass-pill min-h-11 px-4 text-[15px]">
              {t.anterior}
            </button>
          )}
          <button type="button" onClick={() => alCambiar(ultimo ? 0 : paso + 1)} className={ultimo ? "glass-pill min-h-11 px-4 text-[15px]" : "boton-luz px-6"}>
            {ultimo ? t.otraVez : t.siguiente}
          </button>
        </div>
      </div>
    </div>
  );
}
