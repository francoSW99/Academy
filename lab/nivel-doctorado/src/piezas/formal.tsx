import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { Bloque, Ec } from "./formula";

/** La misma lección a tres profundidades. Nada se esconde sin dejar su puerta a la vista. */
export const NIVELES = ["Esencial", "Ingeniería", "Doctorado"] as const;
export const Profundidad = createContext(3);

export function Capa({ nivel, titulo, detalle, children }: { nivel: 2 | 3; titulo: string; detalle: string; children: ReactNode }) {
  const profundidad = useContext(Profundidad);
  const [abierta, setAbierta] = useState(false);
  useEffect(() => setAbierta(false), [profundidad]);
  const ve = profundidad >= nivel || abierta;
  return (
    <div className="capa" data-nivel={nivel}>
      {ve ? children : (
        <button type="button" className="capa-cerrada" onClick={() => setAbierta(true)}>
          <span><b>{titulo}</b> · {detalle}</span>
          <span>Abrir</span>
        </button>
      )}
    </div>
  );
}

/** Definición, teorema o proposición: qué se supone y qué se concluye, con su número. */
export function Enunciado({ tipo, n, nombre, children }: { tipo: "Teorema" | "Proposición" | "Definición"; n: number; nombre: string; children: ReactNode }) {
  return (
    <div className="enunciado" id={`${tipo.toLowerCase().replace("ó", "o")}-${n}`}>
      <p>{tipo} {n} <span>({nombre})</span></p>
      {children}
    </div>
  );
}

export type Linea = { f: string; razon: ReactNode };

/** Una demostración que avanza línea por línea. Cada línea cambia la figura de al lado: se ve lo que dice el álgebra. */
export function Demostracion({ titulo, lineas, figura }: { titulo: string; lineas: Linea[]; figura: (paso: number) => ReactNode }) {
  const [paso, setPaso] = useState(0);
  const [hasta, setHasta] = useState(0);
  const ir = (k: number) => {
    setPaso(k);
    setHasta((h) => Math.max(h, k));
  };
  const ultima = lineas.length - 1;
  return (
    <section className="demo glass-card" aria-label={titulo}>
      <div className="demo-cabeza">
        <h3>{titulo}</h3>
        {hasta < ultima && <button type="button" className="pill" onClick={() => setHasta(ultima)}>Ver completa</button>}
      </div>
      <div className="demo-cuerpo">
        <div>
          <ol>
            {lineas.slice(0, hasta + 1).map((l, i) => (
              <li key={i} className="entra">
                <div className="linea" aria-current={i === paso ? "step" : undefined} onClick={() => setPaso(i)}>
                  <button type="button" className="paso" aria-label={`Mostrar el paso ${i + 1} en la figura`} onClick={() => setPaso(i)}>{i + 1}</button>
                  <Bloque>{l.f}</Bloque>
                  <p className="razon">{l.razon}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="demo-pie">
            {paso < ultima ? (
              <button type="button" className="boton-luz" onClick={() => ir(paso + 1)}>Paso {paso + 2} de {lineas.length}</button>
            ) : (
              <>
                <span className="qed">Queda demostrado. ∎</span>
                <button type="button" className="pill" onClick={() => setPaso(0)}>Verla otra vez</button>
              </>
            )}
          </div>
        </div>
        <div className="demo-figura">{figura(paso)}</div>
      </div>
    </section>
  );
}

export { Ec };
