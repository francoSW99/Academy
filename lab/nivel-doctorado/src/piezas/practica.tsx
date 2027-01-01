import { type ReactNode, useState } from "react";
import { leerNumero } from "../nucleo/numeros";
import { usarBorrador } from "./borrador";

/** Una pregunta de opción múltiple: explica por qué, también cuando fallas. */
export function Pregunta({ pregunta, opciones, buena }: { pregunta: ReactNode; opciones: { t: ReactNode; porque: ReactNode }[]; buena: number }) {
  const [elegida, setElegida] = useState<number | null>(null);
  const bien = elegida === buena;
  return (
    <div className="tarjeta glass-card">
      <p className="rotulo-coral">Comprueba</p>
      <p style={{ marginTop: 6, fontSize: 18.5, fontWeight: 500, lineHeight: 1.45, maxWidth: "60ch" }}>{pregunta}</p>
      <div className="opciones">
        {opciones.map((o, i) => (
          <button key={i} type="button" className="opcion" disabled={bien} data-estado={elegida === i ? (bien ? "bien" : "mal") : undefined} onClick={() => setElegida(i)}>
            {o.t}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {elegida !== null && (
          <p className={`aviso entra ${bien ? "bien" : "mal"}`} key={elegida}>
            <b>{bien ? "Correcto." : "No."}</b> {opciones[elegida].porque}
          </p>
        )}
      </div>
    </div>
  );
}

export type Casilla = {
  etiqueta: ReactNode;
  /** El valor correcto y cuánto se tolera. */
  valor: number;
  tolera: number;
  bien: ReactNode;
  /** Errores típicos: si escribes uno de estos números, te dice qué confundiste. */
  tipicos?: { valor: number; tolera: number; dice: ReactNode }[];
};

/** Una respuesta con número: acepta coma, punto o fracción, y reconoce los errores más comunes. */
export function Numero({ c, id }: { c: Casilla; id: string }) {
  const [texto, setTexto] = usarBorrador(id, "");
  const [dada, setDada] = useState<number | null | undefined>(undefined);
  const bien = typeof dada === "number" && Math.abs(dada - c.valor) <= c.tolera;
  const tipico = typeof dada === "number" && !bien ? c.tipicos?.find((t) => Math.abs((dada as number) - t.valor) <= t.tolera) : undefined;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDada(leerNumero(texto));
      }}
    >
      <div className="entrada">
        <label htmlFor={id}>{c.etiqueta}</label>
        <input id={id} inputMode="decimal" autoComplete="off" value={texto} onChange={(e) => { setTexto(e.target.value); setDada(undefined); }} />
        <button type="submit" className="pill">Revisar</button>
      </div>
      <div aria-live="polite">
        {dada !== undefined && (
          <p className={`aviso entra ${bien ? "bien" : "mal"}`}>
            {dada === null ? <><b>Escribe un número.</b> Sirve 0,25 · 0.25 · 1/4.</> : bien ? <><b>Correcto.</b> {c.bien}</> : <><b>Todavía no.</b> {tipico ? tipico.dice : "Revisa la fórmula o abre una pista."}</>}
          </p>
        )}
      </div>
    </form>
  );
}

export function Problema({ estrellas, titulo, enunciado, children, pistas, solucion }: { estrellas: 1 | 2 | 3; titulo: string; enunciado: ReactNode; children?: ReactNode; pistas: ReactNode[]; solucion: ReactNode }) {
  const [vistas, setVistas] = useState(0);
  const [resuelto, setResuelto] = useState(false);
  return (
    <article className="problema">
      <h3>
        <span className="estrellas" role="img" aria-label={`Dificultad ${estrellas} de 3`}>{"★".repeat(estrellas)}{"☆".repeat(3 - estrellas)}</span>
        {titulo}
      </h3>
      <div className="texto" style={{ marginTop: 10 }}>{enunciado}</div>
      {children}
      {vistas > 0 && <ol className="pistas">{pistas.slice(0, vistas).map((p, i) => <li key={i} className="entra">{p}</li>)}</ol>}
      <div className="demo-pie">
        {vistas < pistas.length && <button type="button" className="pill" onClick={() => setVistas((v) => v + 1)}>{vistas ? "Otra pista" : "Dame una pista"}</button>}
        <button type="button" className="pill" aria-pressed={resuelto} onClick={() => setResuelto((r) => !r)}>{resuelto ? "Ocultar la solución" : "Ver la solución"}</button>
      </div>
      {resuelto && <div className="solucion entra">{solucion}</div>}
    </article>
  );
}

/** Ordenar una demostración: se practica probar sin tener que escribir fórmulas. `lee` es la línea en palabras, para quien la escucha. */
export function Ordena({ lineas }: { lineas: { id: number; c: ReactNode; lee: string; falla: string }[] }) {
  const [puestas, setPuestas] = useState<number[]>([]);
  const [aviso, setAviso] = useState<{ bien: boolean; dice: string } | null>(null);
  const falta = lineas.filter((l) => !puestas.includes(l.id));
  const toca = (id: number) => {
    if (id === puestas.length + 1) {
      const listo = puestas.length + 1 === lineas.length;
      setPuestas([...puestas, id]);
      setAviso(listo ? { bien: true, dice: "Demostración completa. ∎" } : null);
    } else setAviso({ bien: false, dice: lineas.find((l) => l.id === id)?.falla ?? "" });
  };
  return (
    <div style={{ marginTop: 16, maxWidth: 760 }}>
      {puestas.length > 0 && (
        <ol className="pistas" style={{ marginTop: 0 }}>
          {puestas.map((id) => <li key={id} className="entra" style={{ borderColor: "var(--verdadero)" }}>{lineas.find((l) => l.id === id)?.c}</li>)}
        </ol>
      )}
      {falta.length > 0 && (
        <div className="opciones" style={{ maxWidth: "none" }}>
          {falta.map((l) => <button key={l.id} type="button" className="opcion" onClick={() => toca(l.id)}><span className="oculto-visual">{l.lee}</span><span aria-hidden="true">{l.c}</span></button>)}
        </div>
      )}
      <div aria-live="polite">
        {aviso && <p className={`aviso entra ${aviso.bien ? "bien" : "mal"}`}><b>{aviso.bien ? "Correcto." : "Esa va después."}</b> {aviso.dice}</p>}
      </div>
      {puestas.length > 0 && <button type="button" className="pill" style={{ marginTop: 12 }} onClick={() => { setPuestas([]); setAviso(null); }}>Empezar de nuevo</button>}
    </div>
  );
}
