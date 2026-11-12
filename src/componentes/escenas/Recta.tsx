"use client";

import { useEffect, useRef, useState } from "react";
import { ConEnfasis } from "@/componentes/leccion/ConEnfasis";
import { rellenar, textos, type Idioma } from "@/lib/idiomas";
import datos from "./datos/lifesat.json";
import { Titulo } from "./Pasos";

/**
 * Escena «recta» (ML, lección 1): los conceptos de un modelo, definidos sobre el gráfico. Tocas un concepto
 * y ese elemento se destaca, con su definición y su valor real. Datos de Géron (2025), pp. 22 a 25 (lifesat.csv, 27 países).
 * El mínimo se calcula aquí por mínimos cuadrados y da los parámetros del libro: 3,75 y 6,78 × 10⁻⁵.
 */
const CONCEPTOS = ["instancia", "feature", "target", "modelo", "parametros", "error", "entrenar", "inferencia"] as const;
type Concepto = (typeof CONCEPTOS)[number];
const PAISES = datos.paises.filter((p) => !p.falta);
const N = PAISES.length;
const MX = PAISES.reduce((s, p) => s + p.pib, 0) / N;
const MY = PAISES.reduce((s, p) => s + p.y, 0) / N;
const T1 = PAISES.reduce((s, p) => s + (p.pib - MX) * (p.y - MY), 0) / PAISES.reduce((s, p) => s + (p.pib - MX) ** 2, 0);
const T0 = MY - T1 * MX;
const costo = (a: number, b: number) => PAISES.reduce((s, p) => s + (a + b * p.pib - p.y) ** 2, 0) / N;
const MINIMO = costo(T0, T1);
const PUERTO_RICO = 33442;
// Los mismos ejes que el gráfico del libro.
const X = [23500, 62500] as const;
const Y = [4, 9] as const;
const ANCHO = 560;
const ALTO = 340;
const M = { izq: 44, der: 16, arriba: 30, abajo: 56 };
const px = (pib: number) => M.izq + ((pib - X[0]) / (X[1] - X[0])) * (ANCHO - M.izq - M.der);
const py = (y: number) => ALTO - M.abajo - ((Math.min(Y[1], Math.max(Y[0], y)) - Y[0]) / (Y[1] - Y[0])) * (ALTO - M.arriba - M.abajo);
/** La recta antes de entrenar: plana. */
const INICIO = { a: 6.5, b: 0 };

export function Recta({ lang }: { lang: Idioma }) {
  const t = textos(lang).escenas.recta;
  const [concepto, setConcepto] = useState<Concepto>("instancia");
  const [elegido, setElegido] = useState(PAISES.findIndex((p) => p.pais === "Francia"));
  const [recta, setRecta] = useState(INICIO);
  const [pib, setPib] = useState(PUERTO_RICO);
  const cuadro = useRef(0);
  useEffect(() => () => cancelAnimationFrame(cuadro.current), []);

  const numero = (x: number, d = 0) => new Intl.NumberFormat("es-CL", { maximumFractionDigits: d, minimumFractionDigits: d }).format(x);
  const k = CONCEPTOS.indexOf(concepto);
  const es = (...cs: Concepto[]) => cs.includes(concepto);
  const delDato = es("instancia", "feature", "target");
  const { a, b } = es("inferencia") ? { a: T0, b: T1 } : recta;
  const error = costo(a, b);
  const prediccion = T0 + T1 * pib;
  const pais = PAISES[elegido];

  const entrenar = () => {
    cancelAnimationFrame(cuadro.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setRecta({ a: T0, b: T1 });
    const desde = recta.a === T0 ? INICIO : recta;
    const inicio = performance.now();
    const paso = (ahora: number) => {
      const u = Math.min(1, (ahora - inicio) / 900);
      const s = 1 - (1 - u) ** 3;
      setRecta({ a: desde.a + (T0 - desde.a) * s, b: desde.b + (T1 - desde.b) * s });
      if (u < 1) cuadro.current = requestAnimationFrame(paso);
    };
    cuadro.current = requestAnimationFrame(paso);
  };
  const elegir = (c: Concepto) => {
    cancelAnimationFrame(cuadro.current);
    setConcepto(c);
  };

  const valores = { pais: pais.pais, pib: numero(pais.pib), y: numero(pais.y, 1), a: numero(a, 2), b: numero(b * 1e5, 2), error: numero(error, 2), minimo: numero(MINIMO, 2), nuevo: numero(pib), pred: numero(prediccion, 2) };
  const c = t.conceptos[concepto];

  return (
    <section aria-labelledby="escena-recta" className="escena glass-card flex flex-col gap-4">
      <Titulo id="escena-recta" titulo={t.titulo} seToca lang={lang} />

      <div role="group" aria-label={t.elige} className="flex flex-wrap gap-1.5">
        {CONCEPTOS.map((x, i) => (
          <button key={x} type="button" aria-pressed={x === concepto} onClick={() => elegir(x)} className="glass-pill min-h-10 px-3 text-[14px]">
            <span className="mr-1.5 text-tenue tabular-nums">{i + 1}</span>
            {t.conceptos[x].nombre}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center">
        <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label={t.grafico} className="w-full">
          {[4, 5, 6, 7, 8, 9].map((v) => (
            <g key={v}>
              <line x1={M.izq} x2={ANCHO - M.der} y1={py(v)} y2={py(v)} stroke="var(--pizarra-rejilla)" />
              <text x={M.izq - 8} y={py(v) + 5} textAnchor="end" fontSize="16" fill={es("target") ? "var(--marca-texto)" : "var(--tenue)"} className="mueve">
                {v}
              </text>
            </g>
          ))}
          {[30, 40, 50, 60].map((v) => (
            <text key={v} x={px(v * 1000)} y={ALTO - M.abajo + 22} textAnchor="middle" fontSize="16" fill={es("feature") ? "var(--acento-texto)" : "var(--tenue)"} className="mueve">
              {v}
            </text>
          ))}
          <text x={(M.izq + ANCHO - M.der) / 2} y={ALTO - 8} textAnchor="middle" fontSize={es("feature") ? 18 : 16} fontWeight={es("feature") ? 600 : 400} fill={es("feature") ? "var(--acento-texto)" : "var(--tenue)"} className="mueve">
            {t.ejeX}
          </text>
          <text x={M.izq - 30} y={16} fontSize={es("target") ? 18 : 16} fontWeight={es("target") ? 600 : 400} fill={es("target") ? "var(--marca-texto)" : "var(--tenue)"} className="mueve">
            {t.ejeY}
          </text>

          {/* El error: lo que la recta se equivoca en cada país. */}
          {PAISES.map((p) => (
            <line key={p.pais} x1={px(p.pib)} x2={px(p.pib)} y1={py(p.y)} y2={py(a + b * p.pib)} stroke="var(--falso)" strokeWidth="2.5" opacity={es("error", "entrenar") ? 0.8 : 0} />
          ))}
          <line x1={px(X[0])} y1={py(a + b * X[0])} x2={px(X[1])} y2={py(a + b * X[1])} stroke="var(--acento)" strokeWidth={es("modelo", "parametros") ? 5 : 3} strokeLinecap="round" opacity={delDato ? 0 : 1} />
          {PAISES.map((p, i) => {
            const marcado = delDato && i === elegido;
            return (
              <circle key={p.pais} cx={px(p.pib)} cy={py(p.y)} r={marcado ? 9 : 5.5} fill={marcado ? "var(--tinta)" : "var(--tinta-2)"} opacity={delDato && !marcado ? 0.3 : es("inferencia") ? 0.45 : 1} className={`mueve ${delDato ? "cursor-pointer" : ""}`} onClick={delDato ? () => setElegido(i) : undefined}>
                <title>{p.pais}</title>
              </circle>
            );
          })}
          {delDato && (
            <>
              <text x={px(pais.pib)} y={py(pais.y) - 16} textAnchor="middle" fontSize="17" fontWeight="600" fill="var(--tinta)">
                {pais.pais}
              </text>
              <line x1={px(pais.pib)} x2={px(pais.pib)} y1={py(pais.y) + 10} y2={ALTO - M.abajo} stroke="var(--acento)" strokeWidth="2.5" strokeDasharray="5 4" opacity={es("feature") ? 1 : 0} className="mueve" />
              <line x1={M.izq} x2={px(pais.pib) - 10} y1={py(pais.y)} y2={py(pais.y)} stroke="var(--marca-grande)" strokeWidth="2.5" strokeDasharray="5 4" opacity={es("target") ? 1 : 0} className="mueve" />
            </>
          )}
          {es("inferencia") && (
            <>
              <line x1={px(pib)} x2={px(pib)} y1={py(prediccion)} y2={ALTO - M.abajo} stroke="var(--acento)" strokeWidth="2.5" strokeDasharray="5 4" />
              <line x1={M.izq} x2={px(pib)} y1={py(prediccion)} y2={py(prediccion)} stroke="var(--marca-grande)" strokeWidth="2.5" strokeDasharray="5 4" />
              <circle cx={px(pib)} cy={py(prediccion)} r="9" fill="var(--marca-grande)" stroke="var(--fondo)" strokeWidth="2" />
            </>
          )}
        </svg>

        <div key={concepto} aria-live="polite" className="aparece flex min-h-[15rem] flex-col justify-center gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[24px] leading-tight font-medium tracking-[-0.015em] text-acento-texto">{c.nombre}</span>
            <p className="text-[17px] leading-snug text-pretty text-tinta">{c.que}</p>
          </div>
          <p className="rounded-[12px] border border-tinta/[0.06] bg-tinta/[0.04] px-3.5 py-2.5 text-[15.5px] leading-snug text-pretty text-tinta-2">
            <ConEnfasis texto={rellenar(c.aqui, valores)} />
          </p>
          {delDato && <p className="text-[13px] text-tenue">{t.toca}</p>}
          {es("parametros") && (
            <div className="flex flex-col gap-3">
              <Perilla id="recta-a" nombre={t.altura} min={2} max={8} paso={0.05} x={recta.a} alCambiar={(v) => setRecta({ a: v, b: recta.b })} />
              <Perilla id="recta-b" nombre={t.pendiente} min={0} max={12} paso={0.1} x={recta.b * 1e5} alCambiar={(v) => setRecta({ a: recta.a, b: v / 1e5 })} />
            </div>
          )}
          {es("entrenar") && (
            <button type="button" onClick={entrenar} className="boton-luz self-start px-6">
              {t.entrenar}
            </button>
          )}
          {es("inferencia") && <Perilla id="recta-pib" nombre={t.paisNuevo} min={X[0]} max={X[1]} paso={1} x={pib} alCambiar={setPib} />}
          {k < CONCEPTOS.length - 1 && (
            <button type="button" onClick={() => elegir(CONCEPTOS[k + 1])} className="glass-pill min-h-10 self-start px-3.5 text-[14.5px]">
              {rellenar(t.sigue, { nombre: t.conceptos[CONCEPTOS[k + 1]].nombre })}
            </button>
          )}
        </div>
      </div>
      <p className="text-[13px] leading-relaxed text-pretty text-tenue">{t.nota}</p>
    </section>
  );
}

function Perilla({ id, nombre, min, max, paso, x, alCambiar }: { id: string; nombre: string; min: number; max: number; paso: number; x: number; alCambiar: (v: number) => void }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-[14.5px]">
        {nombre}
      </label>
      <input id={id} type="range" min={min} max={max} step={paso} value={x} onChange={(e) => alCambiar(Number(e.target.value))} className="glass-rango" style={{ "--p": `${((x - min) / (max - min)) * 100}%` } as React.CSSProperties} />
    </div>
  );
}
