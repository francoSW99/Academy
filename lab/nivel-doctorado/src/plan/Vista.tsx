import type { ReactNode } from "react";

/** Una figura del plan: el mismo marco que en las lecciones, con una etiqueta en vez de número. */
export function Vista({ etiqueta, titulo, pie, tabla, children }: { etiqueta: string; titulo: string; pie: ReactNode; tabla?: ReactNode; children: ReactNode }) {
  return (
    <figure className="figura glass-card" aria-label={titulo}>
      <div className="figura-cabeza">
        <span className="figura-numero">{etiqueta}</span>
        <span className="figura-titulo">{titulo}</span>
      </div>
      {children}
      <figcaption className="figura-pie">{pie}</figcaption>
      {tabla && (
        <details className="tabla">
          <summary>Ver los números en tabla</summary>
          {tabla}
        </details>
      )}
    </figure>
  );
}
