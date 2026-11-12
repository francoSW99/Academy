import { IconoFlecha } from "@/componentes/Iconos";
import { textos, type Idioma } from "@/lib/idiomas";
import { Revelar } from "./Revelar";

/**
 * Programación tradicional y machine learning frente al mismo problema: decir si una foto es de un gato o de un perro.
 * Dibujo esquemático de la idea de Géron (2025), figuras 1-1 y 1-2. Entra una vez, rápido, de izquierda a derecha: no es un loop.
 */
const EJEMPLOS = ["🐱", "🐶", "🐈", "🐕", "🐱", "🐶"];

export function ReglasOEjemplos({ lang }: { lang: Idioma }) {
  const t = textos(lang).figuras.reglasOEjemplos;
  return (
    <figure className="escena glass-card @container flex flex-col gap-4">
      <Revelar className="flex flex-col gap-3">
        <Carril titulo={t.tradicional} i={0}>
          <Caja i={0} etiqueta={t.tuEscribes}>
            <ul className="flex flex-col gap-0.5 font-mono text-[13.5px] leading-relaxed">
              {t.reglas.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Caja>
          <Flecha i={1} />
          <Caja i={2} etiqueta={t.fotoNueva}>
            <Foto emoji="🐕" />
            <span className="mt-1 text-center text-[13px] text-tinta-2">{t.fotoPie}</span>
          </Caja>
          <Flecha i={3} />
          <Resultado i={4} texto={t.gato} nota={t.falla} bien={false} />
        </Carril>
        <Carril titulo={t.ml} i={5} destacado>
          <Caja i={5} etiqueta={t.tuDas}>
            <div className="grid grid-cols-6 gap-1 @min-[720px]:grid-cols-3">
              {EJEMPLOS.map((e, k) => (
                <div key={k} className="flex flex-col items-center gap-0.5">
                  <Foto emoji={e} chica />
                  <span className={`text-[11.5px] font-medium ${k % 2 === 0 ? "text-acento-texto" : "text-marca-texto"}`}>{k % 2 === 0 ? t.gato : t.perro}</span>
                </div>
              ))}
            </div>
          </Caja>
          <Flecha i={6} />
          <Caja i={7} etiqueta={t.fotoNueva}>
            <Foto emoji="🐕" />
            <span className="mt-1 text-center text-[13px] text-tinta-2">{t.fotoPie}</span>
          </Caja>
          <Flecha i={8} />
          <Resultado i={9} texto={t.perro} nota={t.acierta} bien />
        </Carril>
      </Revelar>
      <figcaption className="text-[13.5px] text-tenue">{t.pie}</figcaption>
    </figure>
  );
}

function Carril({ titulo, i, destacado = false, children }: { titulo: string; i: number; destacado?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex flex-col gap-2.5 rounded-[16px] border p-3.5 ${destacado ? "border-acento" : "border-borde"}`} style={{ "--ritmo": "90ms" } as React.CSSProperties}>
      <span className={`paso text-[16.5px] font-medium ${destacado ? "text-acento-texto" : ""}`} style={{ "--i": i } as React.CSSProperties}>
        {titulo}
      </span>
      <div className="grid items-stretch gap-1.5 @min-[720px]:grid-cols-[minmax(0,5fr)_20px_minmax(0,3fr)_20px_minmax(0,4fr)]">{children}</div>
    </div>
  );
}

function Caja({ i, etiqueta, children }: { i: number; etiqueta: string; children: React.ReactNode }) {
  return (
    <div className="paso flex flex-col gap-1.5 rounded-[12px] border border-tinta/[0.06] bg-tinta/[0.04] px-3 py-2.5" style={{ "--i": i } as React.CSSProperties}>
      <span className="text-[12.5px] font-medium text-tenue">{etiqueta}</span>
      <div className="flex flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}

function Flecha({ i }: { i: number }) {
  return (
    <div aria-hidden className="paso flex items-center justify-center text-tenue" style={{ "--i": i } as React.CSSProperties}>
      <IconoFlecha className="size-[18px] rotate-90 @min-[720px]:rotate-0" />
    </div>
  );
}

function Foto({ emoji, chica = false }: { emoji: string; chica?: boolean }) {
  return (
    <span aria-hidden className={`flex items-center justify-center self-center rounded-[10px] bg-tinta/[0.07] ${chica ? "size-10 text-[24px]" : "size-16 text-[40px]"}`}>
      {emoji}
    </span>
  );
}

function Resultado({ i, texto, nota, bien }: { i: number; texto: string; nota: string; bien: boolean }) {
  return (
    <div className={`paso flex flex-col justify-center gap-1 rounded-[12px] border px-3 py-2.5 ${bien ? "border-verdadero" : "border-falso"}`} style={{ "--i": i } as React.CSSProperties}>
      <span className={`text-[20px] leading-tight font-medium ${bien ? "text-verdadero-texto" : "text-falso-texto"}`}>
        {bien ? "✓" : "✗"} «{texto}»
      </span>
      <span className="text-[13.5px] leading-snug text-pretty text-tinta-2">{nota}</span>
    </div>
  );
}
