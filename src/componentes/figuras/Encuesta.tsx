import { textos, type Idioma } from "@/lib/idiomas";
import { Revelar } from "./Revelar";

/** La encuesta del Literary Digest de 1936: una muestra enorme y sesgada. Cifras de Géron (2025), p. 30. */
export function Encuesta({ lang }: { lang: Idioma }) {
  const t = textos(lang).figuras.encuesta;
  // Anchos: respuestas sobre enviadas (2,4 de 10 millones) y los dos porcentajes de votos.
  const filas = [
    { nombre: t.enviadas, valor: t.enviadasValor, ancho: 100, color: "bg-borde-fuerte" },
    { nombre: t.respuestas, valor: t.respuestasValor, ancho: 24, color: "bg-tinta-2" },
    { nombre: t.prediccion, valor: t.prediccionValor, ancho: 57, color: "bg-marca-grande" },
    { nombre: t.resultado, valor: t.resultadoValor, ancho: 62, color: "bg-acento brillo" },
  ];
  return (
    <figure className="escena glass-card flex flex-col gap-4">
      <span className="text-[15.5px] font-medium">{t.titulo}</span>
      <Revelar className="flex flex-col gap-3">
        {filas.map((f, i) => (
          <div key={f.nombre} className={`paso flex flex-col gap-1.5 ${i === 2 ? "mt-3" : ""}`} style={{ "--i": i } as React.CSSProperties}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[15px] text-tinta-2">{f.nombre}</span>
              <span className="text-[20px] font-light tabular-nums">{f.valor}</span>
            </div>
            <span className="h-2 rounded-full bg-[var(--pizarra-rejilla)]">
              <span className={`block h-full rounded-full ${f.color}`} style={{ width: `${f.ancho}%` }} />
            </span>
          </div>
        ))}
      </Revelar>
      <figcaption className="text-[13.5px] text-tenue">{t.pie}</figcaption>
    </figure>
  );
}
