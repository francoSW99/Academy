"use client";

import { useState } from "react";
import { IconoFlecha } from "@/componentes/Iconos";
import { textos, type Idioma } from "@/lib/idiomas";
import { Nube } from "./Nube";
import { Cuadros, Titulo } from "./Pasos";
import { useCuadro } from "./useCuadro";

/**
 * Escena «supervision» (ML, lección 1): los 5 tipos de aprendizaje. Eliges el tipo y una animación en loop
 * muestra qué recibe el modelo y qué hace con eso. Tipos y ejemplos de Géron (2025), pp. 10 a 17; los dibujos son esquemáticos.
 */
const TIPOS = ["supervisado", "noSupervisado", "semi", "auto", "refuerzo"] as const;
type Tipo = (typeof TIPOS)[number];
/** Cuánto dura cada cuadro del loop de cada tipo. Todos los cuadros duran lo mismo: el loop vuelve a empezar sin pausa. */
const COMPAS = 1300;
const CUADROS: Record<Tipo, number[]> = {
  supervisado: [COMPAS, COMPAS, COMPAS, COMPAS],
  noSupervisado: [COMPAS, COMPAS],
  semi: [COMPAS, COMPAS, COMPAS, COMPAS],
  auto: [COMPAS, COMPAS, COMPAS],
  refuerzo: [COMPAS, COMPAS, COMPAS, COMPAS, COMPAS],
};
/** Las 8 fotos del álbum: a quién muestra cada una, y cuáles nombra el usuario. */
const FOTOS = "ABABBABA";
const ETIQUETADAS = [0, 1];

export function Supervision({ lang }: { lang: Idioma }) {
  const t = textos(lang).escenas.supervision;
  const [tipo, setTipo] = useState<Tipo>("supervisado");
  const { ref, cuadro, setCuadro, pausado, setPausado } = useCuadro(CUADROS[tipo]);
  const c = t.tipos[tipo];
  const foco = (activo: boolean) => `mueve ${activo ? "opacity-100" : "opacity-55"}`;

  return (
    <section ref={ref} aria-labelledby="escena-supervision" className="escena glass-card flex flex-col gap-5">
      <Titulo id="escena-supervision" titulo={t.titulo} seToca lang={lang} />

      <div role="group" aria-label={t.elige} className="flex flex-wrap gap-2">
        {TIPOS.map((x) => (
          <button
            key={x}
            type="button"
            aria-pressed={x === tipo}
            onClick={() => {
              setTipo(x);
              setCuadro(0);
            }}
            className="glass-pill min-h-11 px-3.5 text-[14.5px]"
          >
            {t.tipos[x].nombre}
          </button>
        ))}
      </div>

      <div className="flex min-h-[12rem] flex-col justify-center">
        {tipo === "supervisado" && (
          <div className="grid items-center gap-2 md:grid-cols-[minmax(0,5fr)_22px_minmax(0,3fr)_22px_minmax(0,4fr)]">
            <div className={`flex flex-col gap-1.5 rounded-[14px] border border-borde p-3 ${foco(cuadro <= 1)}`}>
              <span className="text-[12.5px] font-medium text-tenue">{t.ejemplosCon}</span>
              <div className="grid grid-cols-3 gap-2">
                {(["🐱", "🐶", "🐈"] as const).map((e, k) => (
                  <div key={e} className="flex flex-col items-center gap-1">
                    <span aria-hidden className="flex size-12 items-center justify-center rounded-[10px] bg-tinta/[0.07] text-[28px]">
                      {e}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[12.5px] font-medium ${k === 1 ? "bg-marca-grande/20 text-marca-texto" : "bg-acento/20 text-acento-texto"}`}>{k === 1 ? t.perro : t.gato}</span>
                  </div>
                ))}
              </div>
            </div>
            <IconoFlecha className={`size-[18px] rotate-90 justify-self-center text-tenue md:rotate-0 ${foco(cuadro === 1)}`} />
            <div className={`flex flex-col items-center gap-1 rounded-[14px] border p-3 text-center ${cuadro === 1 ? "border-acento bg-suave" : "border-borde"} ${foco(cuadro >= 1)}`}>
              <span className="text-[16px] font-medium">{t.modelo}</span>
              <span className="text-[13px] text-tenue">{cuadro === 0 ? t.sinEntrenar : cuadro === 1 ? t.entrenando : t.entrenado}</span>
            </div>
            <IconoFlecha className={`size-[18px] rotate-90 justify-self-center text-tenue md:rotate-0 ${foco(cuadro === 3)}`} />
            <div className={`flex flex-col gap-1.5 rounded-[14px] border border-dashed border-marca-grande p-3 ${foco(cuadro >= 2)}`}>
              <span className="text-[12.5px] font-medium text-tenue">{t.casoNuevo}</span>
              <div className="flex items-center justify-between gap-3">
                <span aria-hidden className="flex size-12 items-center justify-center rounded-[10px] bg-tinta/[0.07] text-[28px]">
                  🐕
                </span>
                <span className={`mueve rounded-full px-3 py-1 text-[14px] font-medium ${cuadro === 3 ? "bg-marca-grande text-acento-tinta" : "bg-tinta/[0.08] text-tinta-2"}`}>{cuadro === 3 ? t.perro : "?"}</span>
              </div>
            </div>
          </div>
        )}
        {tipo === "noSupervisado" && <Nube tarea="clustering" resuelto={cuadro === 1} etiqueta={c.nombre} />}
        {tipo === "semi" && (
          <div className="mx-auto grid w-full max-w-[440px] grid-cols-4 gap-2.5">
            {[...FOTOS].map((p, k) => {
              const agrupada = cuadro >= 1;
              const conNombre = cuadro === 3 || (cuadro === 2 && ETIQUETADAS.includes(k));
              const tono = !agrupada ? "border-borde-fuerte text-tenue" : p === "A" ? "border-acento text-acento-texto" : "border-marca-grande text-marca-texto";
              return (
                <div key={k} className={`mueve flex aspect-square flex-col items-center justify-center gap-1 rounded-[12px] border-2 ${tono} ${cuadro === 2 && ETIQUETADAS.includes(k) ? "bg-tinta/[0.1]" : ""}`}>
                  <svg aria-hidden viewBox="0 0 24 24" className="size-7 fill-current opacity-80">
                    <circle cx="12" cy="8" r="4.2" />
                    <path d="M3.5 21a8.5 8.5 0 0 1 17 0z" />
                  </svg>
                  <span className="text-[12.5px] font-medium">{conNombre ? (p === "A" ? t.personaA : t.personaB) : "?"}</span>
                </div>
              );
            })}
          </div>
        )}
        {tipo === "auto" && (
          <p className="rounded-[14px] border border-borde px-4 py-4 text-[19px] leading-relaxed">
            {t.frase.antes}{" "}
            <span className={`mueve rounded-[6px] px-1.5 py-0.5 ${cuadro === 1 ? "bg-tinta text-transparent select-none" : cuadro === 2 ? "bg-acento text-acento-tinta" : "bg-tinta/[0.08]"}`}>{t.frase.palabra}</span>
            {t.frase.despues}
          </p>
        )}
        {tipo === "refuerzo" && (
          <ol className="flex flex-wrap items-center justify-center gap-1.5">
            {t.ciclo.map((paso, k) => (
              <li key={paso} className="flex items-center gap-1.5">
                <span className={`mueve rounded-full border px-3 py-1.5 text-[14.5px] ${k === cuadro ? "border-acento bg-acento text-acento-tinta" : "border-borde text-tinta-2"}`}>{paso}</span>
                <IconoFlecha className={`size-4 text-tenue ${k === t.ciclo.length - 1 ? "-rotate-90" : ""}`} />
              </li>
            ))}
          </ol>
        )}
      </div>

      <Cuadros key={tipo} textosCuadro={c.cuadros} cuadro={Math.min(cuadro, c.cuadros.length - 1)} alElegir={setCuadro} pausado={pausado} alPausar={setPausado} lang={lang} />

      <dl className="grid gap-4 border-t border-borde pt-4 sm:grid-cols-2">
        <div className="flex flex-col gap-0.5">
          <dt className="text-[13px] text-tenue">{t.recibe}</dt>
          <dd className="text-[16.5px] leading-snug font-medium text-pretty text-acento-texto">{c.recibe}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="text-[13px] text-tenue">{t.ejemplo}</dt>
          <dd className="text-[15.5px] leading-snug text-pretty text-tinta-2">{c.ejemplo}</dd>
        </div>
      </dl>
      <p className="text-[13px] text-tenue">{t.nota}</p>
    </section>
  );
}
