"use client";

import { textos, type Idioma } from "@/lib/idiomas";
import { Nube, type Tarea } from "./Nube";
import { Titulo } from "./Pasos";
import { useCuadro } from "./useCuadro";

/** Escena «tareas» (ML, lección 1): las 4 tareas típicas, cada una con su dibujo en loop: la pregunta y la respuesta del modelo. */
const TAREAS: Tarea[] = ["clasificacion", "regresion", "clustering", "anomalias"];

export function Tareas({ lang }: { lang: Idioma }) {
  const t = textos(lang).escenas.tareas;
  // Dos cuadros: el problema sin resolver y la respuesta del modelo.
  const { ref, cuadro } = useCuadro([1200, 1300]);

  return (
    <section ref={ref} aria-labelledby="escena-tareas" className="escena glass-card flex flex-col gap-5">
      <Titulo id="escena-tareas" titulo={t.titulo} lang={lang} />
      <div className="grid gap-3 sm:grid-cols-2">
        {TAREAS.map((x) => {
          const c = t.tipos[x];
          return (
            <div key={x} className="flex flex-col gap-2.5 rounded-[16px] border border-tinta/[0.06] bg-tinta/[0.04] p-3.5">
              <div className="flex flex-col">
                <span className="text-[19px] leading-snug font-medium text-acento-texto">{c.nombre}</span>
                <span className="text-[15.5px] text-tinta">{c.pregunta}</span>
              </div>
              <Nube tarea={x} resuelto={cuadro === 1} etiqueta={c.nombre} />
              <p className="text-[14.5px] leading-snug text-pretty text-tinta-2">
                <span className="font-medium text-tinta">{t.entrega}</span> {c.entrega}
              </p>
              <p className="text-[13.5px] leading-snug text-pretty text-tenue">{c.ejemplos}</p>
            </div>
          );
        })}
      </div>
      <p className="text-[13px] text-tenue">{t.nota}</p>
    </section>
  );
}
