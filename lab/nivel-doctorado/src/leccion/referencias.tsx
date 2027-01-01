import type { ReactNode } from "react";

export type Referencia = { autor: string; titulo: string; donde: string; url: string; para: string };

/** En el orden en que se citan. Cada número del texto lleva a su ficha. */
export const REFERENCIAS: Record<string, Referencia> = {
  cauchy: { autor: "Cauchy, A.-L. (1847)", titulo: "Méthode générale pour la résolution des systèmes d'équations simultanées", donde: "Comptes Rendus 25, 536–538. Contexto en Lemaréchal (2012), Documenta Mathematica, 251–254.", url: "https://ems.press/books/dms/251/4938", para: "El origen del método." },
  goh: { autor: "Goh, G. (2017)", titulo: "Why Momentum Really Works", donde: "Distill. doi:10.23915/distill.00006", url: "https://distill.pub/2017/momentum/", para: "El análisis por direcciones propias, con figuras que se tocan." },
  tasas: { autor: "Tibshirani, R. (2018)", titulo: "Gradient Descent", donde: "Apuntes de Convex Optimization, Carnegie Mellon.", url: "https://www.stat.cmu.edu/~ryantibs/convexopt-F18/lectures/grad-descent.pdf", para: "Tasas de convergencia y supuestos." },
  robbins: { autor: "Robbins, H. y Monro, S. (1951)", titulo: "A Stochastic Approximation Method", donde: "Annals of Mathematical Statistics 22(3), 400–407.", url: "https://www.columbia.edu/~ww2040/8100F16/RM51.pdf", para: "Las dos condiciones del calendario de η." },
  bottou: { autor: "Bottou, L., Curtis, F. E. y Nocedal, J. (2018)", titulo: "Optimization Methods for Large-Scale Machine Learning", donde: "SIAM Review 60(2), 223–311. arXiv:1606.04838", url: "https://arxiv.org/abs/1606.04838", para: "El piso del SGD con η fija, en el caso general." },
  ma: { autor: "Ma, S., Bassily, R. y Belkin, M. (2018)", titulo: "The Power of Interpolation", donde: "ICML 2018, PMLR 80.", url: "https://proceedings.mlr.press/v80/ma18a.html", para: "Desde qué tamaño de lote deja de convenir agrandarlo." },
  cohen: { autor: "Cohen, J., Kaur, S., Li, Y., Kolter, J. Z. y Talwalkar, A. (2021)", titulo: "Gradient Descent on Neural Networks Typically Occurs at the Edge of Stability", donde: "ICLR 2021. arXiv:2103.00065", url: "https://arxiv.org/abs/2103.00065", para: "El resultado que replica la figura 5." },
  damian: { autor: "Damian, A., Nichani, E. y Lee, J. D. (2023)", titulo: "Self-Stabilization: The Implicit Bias of Gradient Descent at the Edge of Stability", donde: "ICLR 2023. arXiv:2209.15594", url: "https://arxiv.org/abs/2209.15594", para: "Por qué la curvatura se frena sola." },
  flujos: { autor: "Cohen, J., Damian, A., Talwalkar, A., Kolter, J. Z. y Lee, J. D. (2025)", titulo: "Understanding Optimization in Deep Learning with Central Flows", donde: "ICLR 2025. arXiv:2410.24206", url: "https://arxiv.org/abs/2410.24206", para: "Cómo predecir el promedio del camino en ese borde." },
  datos: { autor: "Pace, R. K. y Barry, R. (1997)", titulo: "Sparse Spatial Autoregressions", donde: "Statistics & Probability Letters 33(3), 291–297. doi:10.1016/S0167-7152(96)00140-X", url: "https://github.com/ageron/data/tree/main/housing", para: "Los datos del censo de 1990. Copia usada: la de Géron." },
};
const ORDEN = Object.keys(REFERENCIAS);

/** La cita en el texto: [3], con enlace a su ficha. */
export function Cita({ a }: { a: keyof typeof REFERENCIAS | string }) {
  const n = ORDEN.indexOf(a) + 1;
  if (!n) throw new Error(`Falta la referencia ${a}`);
  return <a className="ref" href={`#ref-${n}`} aria-label={`Referencia ${n}: ${REFERENCIAS[a].autor}`}>{n}</a>;
}

export function Referencias(): ReactNode {
  return (
    <ol className="referencias">
      {ORDEN.map((id, i) => {
        const r = REFERENCIAS[id];
        return (
          <li key={id} id={`ref-${i + 1}`}>
            <span>{i + 1}</span>
            <span>
              {r.autor}. <a href={r.url} target="_blank" rel="noreferrer">{r.titulo}</a>. {r.donde}{r.donde.endsWith(".") ? "" : "."} <span style={{ color: "var(--tenue)" }}>{r.para}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
