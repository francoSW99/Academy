"use client";

import { rellenar, textos, type Idioma } from "@/lib/idiomas";
import datos from "./datos/lifesat.json";
import { Cuadros, Titulo } from "./Pasos";
import { useCuadro } from "./useCuadro";

/**
 * Escena «representativos» (ML, lección 1): la figura 1-22 de Géron (2025), con sus datos (lifesat_full.csv), en loop.
 * Al sumar los 9 países que faltaban, la recta cambia: los datos de entrenamiento no eran representativos.
 */
const TODOS = datos.paises;
const ajustar = (ps: typeof TODOS) => {
  const n = ps.length;
  const mx = ps.reduce((s, p) => s + p.pib, 0) / n;
  const my = ps.reduce((s, p) => s + p.y, 0) / n;
  const b = ps.reduce((s, p) => s + (p.pib - mx) * (p.y - my), 0) / ps.reduce((s, p) => s + (p.pib - mx) ** 2, 0);
  return { a: my - b * mx, b };
};
const VIEJA = ajustar(TODOS.filter((p) => !p.falta));
const NUEVA = ajustar(TODOS);
const X = [0, 115000] as const;
const Y = [4, 9] as const;
const ANCHO = 640;
const ALTO = 320;
const M = { izq: 40, der: 14, arriba: 12, abajo: 52 };
const px = (pib: number) => M.izq + ((pib - X[0]) / (X[1] - X[0])) * (ANCHO - M.izq - M.der);
const py = (y: number) => ALTO - M.abajo - ((Math.min(Y[1], Math.max(Y[0], y)) - Y[0]) / (Y[1] - Y[0])) * (ALTO - M.arriba - M.abajo);
/** Los países nuevos que se nombran en el gráfico: los extremos y el del estudiante. */
const NOMBRADOS = ["Chile", "Sudáfrica", "Luxemburgo", "Noruega"];

export function Representativos({ lang }: { lang: Idioma }) {
  const t = textos(lang).escenas.representativos;
  const { ref, cuadro, setCuadro, pausado, setPausado } = useCuadro([1500, 1500, 1700]);
  const llegaron = cuadro >= 1;
  const completo = cuadro === 2;
  const r = completo ? NUEVA : VIEJA;
  const numero = (x: number, d = 0) => new Intl.NumberFormat("es-CL", { maximumFractionDigits: d, minimumFractionDigits: d }).format(x);
  const chile = TODOS.find((p) => p.pais === "Chile")!;

  return (
    <section ref={ref} aria-labelledby="escena-representativos" className="escena glass-card flex flex-col gap-5">
      <Titulo id="escena-representativos" titulo={t.titulo} lang={lang} />

      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label={t.grafico} className="w-full">
        {[4, 5, 6, 7, 8, 9].map((v) => (
          <g key={v}>
            <line x1={M.izq} x2={ANCHO - M.der} y1={py(v)} y2={py(v)} stroke="var(--pizarra-rejilla)" />
            <text x={M.izq - 8} y={py(v) + 5} textAnchor="end" fontSize="16" fill="var(--tenue)">
              {v}
            </text>
          </g>
        ))}
        {[20, 40, 60, 80, 100].map((v) => (
          <text key={v} x={px(v * 1000)} y={ALTO - M.abajo + 22} textAnchor="middle" fontSize="16" fill="var(--tenue)">
            {v}
          </text>
        ))}
        <text x={(M.izq + ANCHO - M.der) / 2} y={ALTO - 6} textAnchor="middle" fontSize="16" fill="var(--tenue)">
          {t.ejeX}
        </text>
        {/* La zona que cubrían los datos de entrenamiento. */}
        <rect x={px(23500)} y={M.arriba} width={px(62500) - px(23500)} height={ALTO - M.arriba - M.abajo} fill="var(--acento)" opacity="0.08" />
        <line x1={px(X[0])} y1={py(VIEJA.a + VIEJA.b * X[0])} x2={px(X[1])} y2={py(VIEJA.a + VIEJA.b * X[1])} stroke="var(--acento)" strokeWidth="2" strokeDasharray="6 6" opacity={completo ? 0.7 : 0} className="mueve" />
        <line x1={px(X[0])} y1={py(r.a + r.b * X[0])} x2={px(X[1])} y2={py(r.a + r.b * X[1])} stroke="var(--acento)" strokeWidth="3" strokeLinecap="round" className="mueve" />
        {TODOS.map((p) => (
          <circle key={p.pais} cx={px(p.pib)} cy={py(p.y)} r={p.falta ? 7 : 5} fill={p.falta ? "var(--marca-grande)" : "var(--tinta-2)"} opacity={p.falta && !llegaron ? 0 : 1} className="mueve">
            <title>{p.pais}</title>
          </circle>
        ))}
        {TODOS.filter((p) => NOMBRADOS.includes(p.pais)).map((p) => (
          <text key={p.pais} x={px(p.pib)} y={py(p.y) - 13} textAnchor={p.pib > 90000 ? "end" : "middle"} fontSize="15" fill="var(--marca-texto)" opacity={llegaron ? 1 : 0} className="mueve">
            {p.pais}
          </text>
        ))}
      </svg>

      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-tenue">
        <li className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-tinta-2" />
          {t.leyendaBase}
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-marca-grande" />
          {t.leyendaFaltaban}
        </li>
        <li className="flex items-center gap-1.5">
          <span className="h-2.5 w-4 rounded-[3px] bg-acento/20" />
          {t.leyendaZona}
        </li>
      </ul>

      <dl className={`mueve grid grid-cols-2 gap-4 ${llegaron ? "opacity-100" : "opacity-0"}`}>
        <div className="flex flex-col gap-0.5">
          <dt className="text-[13px] text-tenue">{t.paraChile}</dt>
          <dd className={`text-[28px] leading-tight font-light tabular-nums ${completo ? "text-verdadero-texto" : "text-falso-texto"}`}>{numero(r.a + r.b * chile.pib, 1)}</dd>
          <dd className="text-[13px] text-tenue">{completo ? t.modelo36 : t.modelo27}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="text-[13px] text-tenue">{t.realChile}</dt>
          <dd className="text-[28px] leading-tight font-light text-marca-texto tabular-nums">{numero(chile.y, 1)}</dd>
          <dd className="text-[13px] text-tenue">{rellenar(t.pibChile, { pib: numero(chile.pib) })}</dd>
        </div>
      </dl>

      <Cuadros textosCuadro={t.cuadros} cuadro={cuadro} alElegir={setCuadro} pausado={pausado} alPausar={setPausado} lang={lang} />
      <p className="text-[13px] leading-relaxed text-pretty text-tenue">{t.nota}</p>
    </section>
  );
}
