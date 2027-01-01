import { useState } from "react";
import { num } from "../nucleo/numeros";
import { Vista } from "./Vista";

/** Días hasta la próxima vez, según cuántas veces seguidas acertaste. Fallar vuelve al principio: mañana. */
const PLAZOS = [1, 3, 7, 16, 35, 80];
const DIAS = 60;

type Repaso = { de: string; racha: number; pregunta: string; buena: number; opciones: { t: string; porque: string }[] };
const REPASO: Repaso[] = [
  {
    de: "Descenso de gradiente", racha: 2, pregunta: "El error crece en cada paso. ¿Qué cambias primero?", buena: 1,
    opciones: [
      { t: "Doy más pasos", porque: "Si diverge, cada paso extra te deja más lejos." },
      { t: "Bajo la η", porque: "Pasaste de 2 ÷ λ: cada paso cruza el mínimo y queda más lejos." },
      { t: "Agrando el lote", porque: "El lote baja el ruido. Con η sobre 2 ÷ λ, igual diverge." },
    ],
  },
  {
    de: "Sesgo y varianza", racha: 1, pregunta: "El error es bajo al entrenar y mucho más alto al validar. ¿Qué le pasa al modelo?", buena: 0,
    opciones: [
      { t: "Varianza alta: memoriza", porque: "Aprendió también el ruido de esos datos, y por eso falla con otros." },
      { t: "Sesgo alto: le falta flexibilidad", porque: "Con sesgo alto falla en los dos lados, también al entrenar." },
      { t: "Nada, siempre pasa", porque: "Una diferencia chica es normal. Una grande es la señal." },
    ],
  },
  {
    de: "Máxima verosimilitud", racha: 0, pregunta: "¿Qué ruido convierte la máxima verosimilitud en error cuadrático?", buena: 2,
    opciones: [
      { t: "Uno uniforme", porque: "Ese solo fija un rango: adentro, todas las respuestas valen igual." },
      { t: "Uno de Laplace", porque: "Ese da el error absoluto." },
      { t: "Uno normal, con varianza fija", porque: "El logaritmo de la campana es un cuadrado con signo menos: maximizarlo es minimizar el error cuadrático." },
    ],
  },
];

/** Las próximas vueltas de una pregunta, si sigues acertando. Las que caen fuera del gráfico quedan en el borde, sin verse. */
function vueltas(racha: number): number[] {
  let dia = 0;
  return [0, 1, 2, 3].map((k) => (dia += PLAZOS[Math.min(PLAZOS.length - 1, racha + k)]));
}
const cuando = (d: number) => (d === 1 ? "mañana" : `en ${num(d)} días`);

/** El prototipo de la página del curso: qué hacer hoy, en tres cosas. El repaso funciona; lo demás es un enlace. */
export function TuDia() {
  const [n, setN] = useState(0);
  const [dadas, setDadas] = useState<(number | null)[]>([null, null, null]);
  const listo = n === REPASO.length;
  const q = REPASO[Math.min(n, REPASO.length - 1)];
  const dada = dadas[Math.min(n, REPASO.length - 1)];
  const bien = dada === q.buena;
  const nueva = (i: number) => (dadas[i] === null || dadas[i] === REPASO[i].buena ? REPASO[i].racha + 1 : 0);
  const manana = REPASO.filter((_, i) => dadas[i] !== null && nueva(i) === 0).length;
  return (
    <Vista
      etiqueta="Prototipo"
      titulo="Tu día: lo primero que verías al entrar"
      pie={<><b>Qué es real aquí:</b> el repaso funciona, con preguntas de tres lecciones ya publicadas. Los minutos y los plazos son una propuesta: hay evidencia a favor de espaciar, no de estos días exactos.</>}
    >
      <div className="dia">
        <ol className="dia-pasos">
          <li data-listo={listo ? "" : undefined}>
            <span className="paso">{listo ? "✓" : 1}</span>
            <div>
              <h4>Repaso <span>3 preguntas · 3 min</span></h4>
              <div aria-live="polite">
                {listo ? (
                  <>
                    <p>Listo. {manana ? `Mañana ${manana === 1 ? "vuelve la que fallaste" : `vuelven las ${manana} que fallaste`}.` : "Mañana no te toca ninguna de estas."}</p>
                    <button type="button" className="pill" style={{ marginTop: 10 }} onClick={() => { setN(0); setDadas([null, null, null]); }}>Probar otra vez</button>
                  </>
                ) : (
                  <div key={n} className="entra">
                    <p className="dia-de">{n + 1} de 3 · {q.de}</p>
                    <p className="dia-pregunta">{q.pregunta}</p>
                    <div className="opciones">
                      {q.opciones.map((o, i) => (
                        <button key={o.t} type="button" className="opcion" disabled={dada !== null} data-estado={dada === null ? undefined : i === q.buena ? "bien" : dada === i ? "mal" : undefined} onClick={() => setDadas(dadas.map((v, k) => (k === n ? i : v)))}>{o.t}</button>
                      ))}
                    </div>
                    {dada !== null && (
                      <>
                        <p className={`aviso entra ${bien ? "bien" : "mal"}`}><b>{bien ? "Correcto." : "No."}</b> {q.opciones[dada].porque} {bien ? "Vuelve" : "Vuelve a salir"} {cuando(vueltas(nueva(n))[0])}.</p>
                        <button type="button" className="boton-luz" style={{ marginTop: 12 }} onClick={() => setN(n + 1)}>{n === 2 ? "Terminar" : "Siguiente"}</button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </li>
          <li>
            <span className="paso">2</span>
            <div><h4>Lección nueva <span>25 min</span></h4><p>Regresión lineal: predecir y explicar un número.</p></div>
          </li>
          <li>
            <span className="paso">3</span>
            <div><h4>Audita <span>10 min</span></h4><p><a href="#laboratorio">Encuentra el paso malo</a> de un descenso que explota.</p></div>
          </li>
        </ol>
        <div>
          <p className="panel-titulo">Cuándo vuelve cada pregunta <span>si sigues acertando</span></p>
          <ul className="vueltas">
            {REPASO.map((p, i) => {
              const dias = vueltas(nueva(i));
              return (
                <li key={p.de} data-ahora={!listo && i === n ? "" : undefined}>
                  <span>{p.de}</span>
                  <span className="vueltas-eje" role="img" aria-label={`Vuelve a los ${dias.filter((d) => d <= DIAS).join(", ")} días`}>
                    <i data-hoy="" style={{ "--d": 0, opacity: dadas[i] === null ? 1 : 0.25 } as React.CSSProperties} />
                    {dias.map((d, k) => <i key={k} style={{ "--d": Math.min(1, d / DIAS), opacity: d > DIAS ? 0 : 1 } as React.CSSProperties} />)}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="vueltas-dias" aria-hidden="true"><span>hoy</span><span>20 días</span><span>40</span><span>60</span></div>
          <ul className="puntos chicos">
            <li><b>Aciertas:</b> el plazo crece cerca del doble.</li>
            <li><b>Fallas:</b> vuelve mañana.</li>
          </ul>
        </div>
      </div>
    </Vista>
  );
}
