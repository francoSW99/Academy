import { Escena } from "@/componentes/escenas";
import { Figura } from "@/componentes/figuras";
import { textos, type Idioma } from "@/lib/idiomas";
import type { Fuente, Idea, Trozo } from "@/ruta/tipos";
import { Comprueba } from "./Comprueba";
import { ConEnfasis } from "./ConEnfasis";

export { ConEnfasis };
import { Respaldos } from "./Fuentes";

/**
 * Una idea de la lección, que se lee de corrido: la explicación, la escena para tocar y, después,
 * el ejemplo real y la conclusión. Sin recuadros que corten el hilo.
 */
export function IdeaLeccion({ idea, numero, id, fuentes, lang }: { idea: Idea; numero: number; id: string; fuentes: Fuente[]; lang: Idioma }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="flex flex-col gap-6 border-t border-borde pt-12 first-of-type:border-t-0 first-of-type:pt-0">
      <h2 id={`${id}-titulo`} className="flex items-baseline gap-3 text-[clamp(26px,3vw,36px)] leading-tight font-semibold tracking-[-0.022em] text-balance">
        <span className="text-marca-grande tabular-nums">{numero}</span>
        {idea.titulo}
      </h2>
      {idea.clave && (
        <p className="max-w-[40ch] text-[clamp(20px,2.3vw,25px)] leading-snug font-medium tracking-[-0.012em] text-pretty text-tinta">
          <ConEnfasis texto={idea.clave} />
        </p>
      )}
      <Parrafos texto={idea.texto} lang={lang} />
      {idea.escenas?.map((e) => <Escena key={e} nombre={e} lang={lang} />)}
      {idea.despues && <Parrafos texto={idea.despues} lang={lang} />}
      {idea.cita && (
        <blockquote lang="en" className="flex max-w-[68ch] flex-col gap-1 border-l-2 border-borde-fuerte pl-4">
          <span lang={lang} className="text-[12.5px] font-medium text-tenue">
            {textos(lang).leccion.citaOriginal} · {fuentes.find((f) => f.id === idea.cita!.fuente)?.corta}
            {idea.cita.donde && `, ${idea.cita.donde}`}
          </span>
          <span className="text-[15.5px] leading-relaxed text-pretty text-tinta-2 italic">“{idea.cita.texto}”</span>
        </blockquote>
      )}
      <Respaldos respaldos={idea.fuentes} fuentes={fuentes} lang={lang} />
    </section>
  );
}

/** Los párrafos de una idea, con los diagramas que van entre ellos. */
export function Parrafos({ texto, lang }: { texto: Trozo[]; lang: Idioma }) {
  if (texto.length === 0) return null;
  return (
    <div className="flex flex-col gap-4">
      {texto.map((trozo, k) =>
        typeof trozo === "string" ? (
          <p key={k} className="max-w-[68ch] text-[17.5px] leading-relaxed text-pretty text-tinta-2">
            <ConEnfasis texto={trozo} />
          </p>
        ) : "figura" in trozo ? (
          <div key={k} className="py-2">
            <Figura nombre={trozo.figura} lang={lang} />
          </div>
        ) : "escena" in trozo ? (
          <div key={k} className="py-2">
            <Escena nombre={trozo.escena} lang={lang} />
          </div>
        ) : "lista" in trozo ? (
          <ul key={k} className="flex max-w-[68ch] flex-col gap-2.5">
            {trozo.lista.map((x) => (
              <li key={x} className="grid grid-cols-[14px_minmax(0,1fr)] gap-x-2 text-[17px] leading-relaxed text-pretty text-tinta-2">
                <span aria-hidden className="mt-[0.62em] size-1.5 rounded-full bg-marca-grande" />
                <span>
                  <ConEnfasis texto={x} />
                </span>
              </li>
            ))}
          </ul>
        ) : "terminos" in trozo ? (
          <dl key={k} className="grid gap-2 py-1 sm:grid-cols-2">
            {trozo.terminos.map(([termino, definicion]) => (
              <div key={termino} className="flex flex-col gap-1 rounded-[14px] border border-tinta/[0.06] bg-tinta/[0.04] px-4 py-3">
                <dt className="text-[16.5px] leading-snug font-medium text-acento-texto">{termino}</dt>
                <dd className="text-[15px] leading-snug text-pretty text-tinta-2">
                  <ConEnfasis texto={definicion} />
                </dd>
              </div>
            ))}
          </dl>
        ) : "tabla" in trozo ? (
          <div key={k} className="overflow-x-auto py-1">
            <table className="w-full max-w-[760px] text-left text-[15.5px] leading-snug">
              <thead>
                <tr>
                  {trozo.tabla.columnas.map((c) => (
                    <th key={c} className="border-b border-borde-fuerte py-2 pr-4 text-[13px] font-medium text-tenue">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {trozo.tabla.filas.map((fila) => (
                  <tr key={fila.join()}>
                    {fila.map((celda, j) => (
                      <td key={j} className={`border-b border-borde py-2.5 pr-4 align-top text-pretty ${j === 0 ? "font-medium text-tinta" : "text-tinta-2"}`}>
                        <ConEnfasis texto={celda} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div key={k} className="py-1">
            <Comprueba pregunta={trozo.comprueba} lang={lang} />
          </div>
        ),
      )}
    </div>
  );
}
