import { type ReactNode, useEffect, useRef, useState } from "react";
import { DemoDos, DemoPiso, DemoUno } from "../figuras/demos";
import { FigBorde } from "../figuras/FigBorde";
import { FigLimite } from "../figuras/FigLimite";
import { FigPaso } from "../figuras/FigPaso";
import { FigRuido } from "../figuras/FigRuido";
import { FigValle } from "../figuras/FigValle";
import type { Distritos, Resumen } from "../nucleo/descenso";
import { num } from "../nucleo/numeros";
import { Capa, Demostracion, Ec, Enunciado, NIVELES, Profundidad } from "../piezas/formal";
import { M, tex, texB } from "../piezas/formula";
import { Numero, Ordena, Pregunta, Problema } from "../piezas/practica";
import { Audita, Laboratorio } from "./Laboratorio";
import { Taller } from "./Taller";
import { Cita, Referencias } from "./referencias";

const Nota = ({ titulo, children }: { titulo: string; children: ReactNode }) => (
  <aside className="nota"><b>{titulo}</b>{children}</aside>
);
const Idea = ({ n, id, titulo, clave, children }: { n: number; id: string; titulo: string; clave: ReactNode; children: ReactNode }) => (
  <section className="idea" id={id}>
    <h2><span className="n">{n}</span><span>{titulo}</span></h2>
    <p className="clave">{clave}</p>
    {children}
  </section>
);

export const SECCIONES = [
  { id: "paso", t: "Cada paso baja por la pendiente" },
  { id: "limite", t: "La tasa tiene un límite exacto" },
  { id: "valle", t: "Manda la dirección más empinada" },
  { id: "ruido", t: "El ruido pone un piso" },
  { id: "red", t: "En una red, la curvatura busca el límite" },
  { id: "laboratorio", t: "Laboratorio" },
  { id: "problemas", t: "Problemas" },
  { id: "referencias", t: "Referencias" },
];

const INCLUYE = ["Las cinco ideas, con sus figuras.", "Suma el código, el diagnóstico y un problema.", "Suma los teoremas, las demostraciones, el paper y los problemas difíciles."];

export function Leccion({ d, r }: { d: Distritos; r: Resumen }) {
  const [nivel, setNivel] = useState(3);
  const cuerpo = useRef<HTMLDivElement>(null);
  const [minutos, setMinutos] = useState(0);
  // El tiempo de lectura sale de las palabras que se ven con esta profundidad: 200 por minuto, sin contar fórmulas ni gráficos.
  useEffect(() => {
    const copia = cuerpo.current?.cloneNode(true) as HTMLElement | undefined;
    copia?.querySelectorAll(".katex, svg, .codigo, .referencias, .oculto-visual, details").forEach((e) => e.remove());
    setMinutos(Math.max(1, Math.round((copia?.textContent ?? "").split(/\s+/).filter(Boolean).length / 200)));
  }, [nivel]);

  return (
    <Profundidad.Provider value={nivel}>
      <article className="glass-reader lectura">
        <header className="portada glass-destacada">
          <div className="fila">
            <span className="insignia">ML y Deep Learning</span>
            <span className="insignia">Módulo 2 · Lección 8</span>
            <span className="insignia">{minutos} min de lectura</span>
            <span className="insignia">5 figuras · 20.640 datos reales</span>
          </div>
          <h1>Descenso de gradiente</h1>
          <p className="bajada">Cuándo converge, qué tan rápido y qué lo frena. Demostrado, medido con datos reales y puesto a prueba en una red.</p>
          <div style={{ marginTop: 26 }}>
            <div className="segmentado" role="group" aria-label="Profundidad de la lección">
              {NIVELES.map((t, i) => <button key={t} type="button" aria-pressed={nivel === i + 1} onClick={() => setNivel(i + 1)}>{t}</button>)}
            </div>
            <p style={{ marginTop: 10, color: "var(--tenue)", fontSize: 15.5 }} aria-live="polite">{INCLUYE[nivel - 1]}</p>
          </div>
        </header>

        <div className="cuerpo" ref={cuerpo}>
          <Idea n={1} id="paso" titulo="Cada paso baja por la pendiente" clave="El descenso repite una operación: mide la pendiente del error y da un paso en contra.">
            <div className="con-margen">
              <Ec n="1">{texB`w_{t+1} = w_t - \tasa \, \pendu{w_t}`}</Ec>
              <Nota titulo="Notación">J es el error cuadrático medio, w es el peso del ingreso y t cuenta los pasos. Toca un símbolo de color para ver qué es.</Nota>
            </div>
            <FigPaso r={r} />
            <div className="con-margen">
              <ul className="puntos">
                <li><b>La pendiente promete.</b> En w = 5 vale −265,6: si w sube 1, el error debería bajar unos 266. Baja 262, porque la curva se aplana.</li>
                <li><b>Los pasos se achican solos.</b> El primero mueve w en 13,3 y el noveno en 0,4. La η no cambió: cambió la pendiente.</li>
                <li><b>Donde la pendiente es 0, se detiene.</b> Aquí eso es el mínimo. En una red también puede ser un punto de silla.</li>
              </ul>
              <Nota titulo="De dónde viene">Cauchy lo publicó en 1847, para resolver sistemas de ecuaciones.<Cita a="cauchy" /></Nota>
            </div>
            <Pregunta
              pregunta="Estás en w = 60 y la pendiente vale +131. Con η = 0,1, ¿dónde queda w?"
              buena={0}
              opciones={[
                { t: "En 46,9", porque: "La pendiente es positiva, así que w baja: 60 − 0,1 · 131 = 46,9." },
                { t: "En 73,1", porque: "Eso es subir la cuesta: sumaste el paso en vez de restarlo." },
                { t: "En −71", porque: "Te saltaste la η: restaste la pendiente entera." },
              ]}
            />
          </Idea>

          <Idea n={2} id="limite" titulo="La tasa tiene un límite exacto" clave="Si η pasa de 2 ÷ λ, cada paso te deja más lejos del mínimo. No es una regla práctica: es un teorema.">
            <FigLimite r={r} />
            <div className="con-margen">
              <ul className="puntos">
                <li><b>λ es la curvatura.</b> Dice cuánto cambia la pendiente cuando w se mueve 1. Aquí es 2 · varianza del ingreso = 7,22.</li>
                <li><b>Rebotar no es fallar.</b> Entre 1/λ y 2/λ el camino cruza el mínimo en cada paso, y aun así llega.</li>
                <li><b>El límite depende de las unidades.</b> Si mides el ingreso en miles de USD, la curvatura crece 100 veces y el límite baja 100 veces.</li>
              </ul>
              <Nota titulo="Hasta dónde vale">El error cuadrático de una recta es una parábola exacta. Otros errores se parecen a una parábola solo cerca del mínimo.</Nota>
            </div>
            <Capa nivel={3} titulo="Teorema 1" detalle="enunciado y demostración en 5 pasos">
              <Enunciado tipo="Teorema" n={1} nombre="convergencia en una parábola">
                <p>Sea <M>{tex`J`}</M> una parábola de curvatura <M>{tex`\curv>0`}</M> y sea <M>{tex`\err{t} = w_t - \opt{w}`}</M> la distancia al mínimo. Con <M>{tex`\tasa`}</M> fija, en cada paso <M>{tex`t`}</M> se cumple</p>
                <Ec n="2">{texB`\err{t} = (1-\tasa\curv)^{t}\;\err{0}`}</Ec>
                <p>Si no partes en el mínimo, el descenso converge a él si y solo si <M>{tex`0<\tasa<2/\curv`}</M>. Con <M>{tex`\tasa=1/\curv`}</M> llega en un paso.</p>
              </Enunciado>
              <Demostracion
                titulo="Demostración"
                figura={(p) => <DemoUno r={r} paso={p} />}
                lineas={[
                  { f: texB`J(w)=J(\opt{w})+\tfrac{1}{2}\,\curv\,(w-\opt{w})^2`, razon: "El punto de partida: el error es una parábola de curvatura λ." },
                  { f: texB`\pendu{w}=\curv\,(w-\opt{w})=\curv\,\err{}`, razon: "Se deriva. La pendiente es proporcional a la distancia." },
                  { f: texB`\begin{aligned}\err{t+1}&=\err{t}-\tasa\curv\,\err{t}\\&=(1-\tasa\curv)\,\err{t}\end{aligned}`, razon: "Se reemplaza en la ecuación (1) y se resta w* a ambos lados. La figura usa η = 0,05." },
                  { f: texB`\err{t}=(1-\tasa\curv)^{t}\,\err{0}`, razon: "Por inducción: cada paso multiplica por el mismo número." },
                  { f: texB`|1-\tasa\curv|<1\iff 0<\tasa<\dfrac{2}{\curv}`, razon: "Las potencias van a 0 solo si el factor está entre −1 y 1. Si su tamaño es 1 o más, la distancia no baja nunca." },
                ]}
              />
            </Capa>
          </Idea>

          <Idea n={3} id="valle" titulo="Con más pesos, manda la dirección más empinada" clave="Cada dirección del valle tiene su curvatura. La más empinada fija el límite de η; la más plana fija la espera.">
            <FigValle r={r} />
            <div className="con-margen">
              <ul className="puntos">
                <li><b>κ mide el problema.</b> Con κ = 104 hacen falta 241 pasos para quedar al 1 %. Con κ = 1 basta uno.</li>
                <li><b>Estandarizar cambia el valle, no el modelo.</b> La recta final es la misma, y las predicciones también.</li>
                <li><b>No siempre hace falta.</b> Un árbol de decisión no usa gradiente: cambiar la escala de una columna no lo afecta.</li>
              </ul>
              <Nota titulo="Para ver más">Goh explica estas mismas direcciones, y cómo el momentum mejora el factor.<Cita a="goh" /></Nota>
            </div>
            <Capa nivel={3} titulo="Teorema 2" detalle="la mejor tasa fija, y su demostración en 5 pasos">
              <Enunciado tipo="Teorema" n={2} nombre="la mejor tasa fija en un valle">
                <p>Sea <M>{tex`J`}</M> cuadrática, con hessiano <M>{tex`H`}</M> y curvaturas entre <M>{tex`\mumin > 0`}</M> y <M>{tex`\Lmax`}</M>. Entonces<Cita a="tasas" /></p>
                <Ec n="3">{texB`\begin{aligned}\lVert \err{t}\rVert &\le \rho(\tasa)^{t}\,\lVert \err{0}\rVert\\[4pt] \rho(\tasa)&=\max\{|1-\tasa\mumin|,\;|1-\tasa\Lmax|\}\end{aligned}`}</Ec>
                <p>La tasa fija con el factor más chico, y ese factor, son</p>
                <Ec n="4">{texB`\begin{gathered}\tasam=\frac{2}{\mumin+\Lmax}\qquad \rho^{*}=\frac{\kap-1}{\kap+1}\\[6pt] \text{con}\quad\kap=\Lmax/\mumin\end{gathered}`}</Ec>
              </Enunciado>
              <Demostracion
                titulo="Demostración"
                figura={(p) => <DemoDos r={r} paso={p} />}
                lineas={[
                  { f: texB`\err{t+1}=(I-\tasa H)\,\err{t}`, razon: "La misma cuenta del teorema 1, ahora con un vector. H guarda todas las curvaturas." },
                  { f: texB`q_i\T\err{t+1}=(1-\tasa\lambda_i)\;q_i\T\err{t}`, razon: "H es simétrica, así que tiene direcciones propias perpendiculares. En cada una rige el teorema 1 con su propia curvatura." },
                  { f: texB`\lVert\err{t}\rVert\le\max_i|1-\tasa\lambda_i|^{t}\;\lVert\err{0}\rVert`, razon: "Las partes perpendiculares se suman como en Pitágoras. Manda el factor más grande, y siempre está en un extremo: μ o L." },
                  { f: texB`\begin{aligned}&1-\tasa\mumin=\tasa\Lmax-1\\[2pt]&\iff\;\tasa=\dfrac{2}{\mumin+\Lmax}\end{aligned}`, razon: "Al subir η, un factor baja y el otro termina subiendo. El menor máximo está donde se cruzan." },
                  { f: texB`\rho^{*}=\dfrac{\Lmax-\mumin}{\Lmax+\mumin}=\dfrac{\kap-1}{\kap+1}`, razon: "Se reemplaza η* y se divide arriba y abajo por μ." },
                ]}
              />
            </Capa>
          </Idea>

          <Idea n={4} id="ruido" titulo="Con lotes, el ruido pone un piso" clave="Un lote da una pendiente parecida, no exacta. Con η fija, el camino nunca se queda quieto en el mínimo.">
            <FigRuido r={r} />
            <div className="con-margen">
              <ul className="puntos">
                <li><b>El piso depende de η ÷ B.</b> Con η chica, la mitad de η deja la mitad del piso. El doble de lote, también.</li>
                <li><b>El lote mueve el límite.</b> Con lotes de 1, η no puede pasar de 0,033. Con todos los datos, de 0,277.</li>
                <li><b>Una η que baja de a poco quita el piso.</b> Es la condición clásica de Robbins y Monro, de 1951:<Cita a="robbins" /> <M>{tex`\textstyle\sum_t \tasa_t = \infty`}</M> y <M>{tex`\textstyle\sum_t \tasa_t^{2} < \infty`}</M>.</li>
              </ul>
              <Nota titulo="Agrandar el lote se agota">De lotes de 100 a usar todos los datos, el límite solo pasa de 0,259 a 0,277. Hay un tamaño desde el que ya no conviene.<Cita a="ma" /></Nota>
            </div>
            <Capa nivel={3} titulo="Proposición 3" detalle="cuánto mide el piso, en 4 pasos">
              <Enunciado tipo="Proposición" n={3} nombre="el piso del SGD">
                <p>Cada paso usa <M>{tex`B`}</M> datos sorteados con reposición. Con <M>{tex`\tasa`}</M> fija y chica, lo que sobra de error se estabiliza, en promedio, en<Cita a="bottou" /></p>
                <Ec n="5">{texB`\begin{gathered}\E[J(w_t)]-J(\opt{w})\;\longrightarrow\\[4pt] \frac{\tasa}{4B}\,\operatorname{tr}(C)+O(\tasa^{2})\end{gathered}`}</Ec>
                <p><M>{tex`C`}</M> es la covarianza del gradiente de un solo dato, medida en el mínimo.</p>
              </Enunciado>
              <Demostracion
                titulo="De dónde sale"
                figura={(p) => <DemoPiso r={r} paso={p} />}
                lineas={[
                  { f: texB`\err{t+1}=\err{t}-\tasa\,(H\err{t}+\xi_t)`, razon: "El gradiente del lote es el verdadero más un ruido ξ. El ruido tiene promedio 0 y, cerca del mínimo, covarianza C ÷ B." },
                  { f: texB`\begin{aligned}S_{t+1}=S_t&-\tasa\,(HS_t+S_tH)\\&+\dfrac{\tasa^{2}}{B}\,C+\cdots\end{aligned}`, razon: "S es el promedio de e·eᵀ: cuánto se dispersan las corridas. Los puntos son términos más chicos." },
                  { f: texB`HS+SH=\dfrac{\tasa}{B}\,C`, razon: "En el piso S deja de cambiar: lo que el paso encoge iguala a lo que el ruido agrega." },
                  { f: texB`\begin{aligned}\E[J]-J(\opt{w})&=\tfrac{1}{2}\operatorname{tr}(HS)\\&=\dfrac{\tasa}{4B}\operatorname{tr}(C)\end{aligned}`, razon: "Se toma la traza a ambos lados, con tr(HS) = tr(SH). La fórmula calza con η chica. Con η = 0,1 y lotes de 10 da 406, y el valor exacto es 978." },
                ]}
              />
            </Capa>
          </Idea>

          <Idea n={5} id="red" titulo="En una red, la curvatura busca el límite" clave="En una red la curvatura no es fija. Sube mientras la red aprende, llega cerca de 2 ÷ η y se queda ahí.">
            <FigBorde />
            <ul className="puntos">
              <li><b>El teorema 1 supone curvatura fija.</b> La red rompe ese supuesto, y aparece algo que el teorema no predice.</li>
              <li><b>Un salto en el error no siempre es un bug.</b> Mira la tendencia de cientos de pasos antes de bajar η.</li>
            </ul>
            <Capa nivel={3} titulo="Leer el paper" detalle="qué dice, qué vimos, qué no prueba y qué sigue abierto">
              <div className="cuatro">
                <div className="glass-card"><h4>Qué dice el paper</h4><p>Con todos los datos en cada paso, la curvatura más grande de una red sube y queda rondando 2/η. El error sube y baja en lo corto, y baja a la larga.<Cita a="cohen" /></p></div>
                <div className="glass-card"><h4>Qué vimos nosotros</h4><p>En 15 corridas, con 3 tasas y 5 semillas, la curvatura final quedó entre 1,00 y 1,04 veces el límite. Con la primera semilla y η = 0,08, el error subió en 1.225 de los 3.000 pasos.</p></div>
                <div className="glass-card"><h4>Qué no prueba</h4><p>Es una red chica, con 600 datos y sin lotes. No dice qué pasa con Adam, con lotes ni con un modelo grande.</p></div>
                <div className="glass-card"><h4>Qué sigue abierto</h4><p>Hay una explicación de por qué se frena sola<Cita a="damian" /> y una forma de predecir el promedio del camino.<Cita a="flujos" /> Hacerlo en redes grandes todavía es caro.</p></div>
              </div>
            </Capa>
          </Idea>

          <section className="bloque idea" id="laboratorio">
            <h2><span>Laboratorio</span></h2>
            <p className="clave">El mismo descenso, en Python: lo predices, lo corres y lo auditas. Si te preparas para entrevistas, también lo escribes.</p>
            <Capa nivel={2} titulo="Código" detalle="predecir, correr Python en la página y encontrar un error">
              <Laboratorio d={d} r={r} />
              <Audita r={r} />
            </Capa>
            <Capa nivel={2} titulo="Taller" detalle="optativo: escribir la función, como en una entrevista">
              <Taller d={d} />
            </Capa>
            <Capa nivel={2} titulo="Diagnóstico" detalle="del síntoma a la causa, con su teorema">
              <h3 style={{ fontSize: 21, fontWeight: 600, marginTop: 36 }}>Del síntoma a la causa</h3>
              <div className="apila tabla-caja">
                <table>
                  <thead><tr><th scope="col">Lo que ves</th><th scope="col">Causa probable</th><th scope="col">Qué haces</th><th scope="col">Por qué</th></tr></thead>
                  <tbody>
                    {[
                      ["El error crece cada vez más", "η pasó de 2/λ", "Divide η por 10 y revisa si la pérdida suma en vez de promediar", <a key="a" href="#teorema-1">Teorema 1</a>],
                      ["El error baja en zigzag", "η está entre 1/λ y 2/λ en la dirección empinada", "Baja η a la mitad o estandariza las columnas", <a key="b" href="#teorema-1">Teorema 1</a>],
                      ["Cae rápido y después casi no baja", "κ es grande: falta la dirección plana", "Estandariza las columnas", <a key="c" href="#teorema-2">Teorema 2</a>],
                      ["Da vueltas a la misma altura", "El ruido de los lotes", "Baja η de a poco o agranda el lote", <a key="d" href="#proposicion-3">Proposición 3</a>],
                      ["En una red, el error salta y vuelve a bajar", "La curvatura llegó a 2/η", "Mira la tendencia antes de tocar nada", <a key="e" href="#figura-5">Figura 5</a>],
                    ].map((f, i) => <tr key={i}>{f.map((c, j) => <td key={j} data-t={["", "Causa", "Qué haces", "Por qué"][j] || undefined}>{c}</td>)}</tr>)}
                  </tbody>
                </table>
              </div>
            </Capa>
          </section>

          <section className="bloque idea" id="problemas">
            <h2><span>Problemas</span></h2>
            <p className="clave">Con lápiz y papel. Si te equivocas, te decimos qué confundiste.</p>
            <Capa nivel={2} titulo="Problema 1" detalle="usar el teorema 1">
              <div className="tarjeta glass-card">
                <Problema
                  estrellas={1}
                  titulo="Una curvatura más grande"
                  enunciado="El error es una parábola con curvatura λ = 12."
                  pistas={["El límite del teorema 1 es 2 ÷ λ.", "El factor por paso con η = 0,1 es 1 − 0,1 · 12.", "Busca el primer t en que el factor, sin signo y elevado a t, baja de 0,01."]}
                  solucion={
                    <>
                      <p>El límite es 2 ÷ 12 = 0,167.</p>
                      <p style={{ marginTop: 8 }}>Con η = 0,1 el factor es 1 − 1,2 = −0,2: cruza el mínimo en cada paso y deja el 20 % de la distancia.</p>
                      <p style={{ marginTop: 8 }}>0,2² = 0,04 y 0,2³ = 0,008. Recién en el paso 3 queda menos del 1 %.</p>
                    </>
                  }
                >
                  <Numero id="p1a" c={{ etiqueta: "¿Cuál es el límite de η?", valor: 1 / 6, tolera: 0.002, bien: "2 ÷ 12 = 0,167.", tipicos: [{ valor: 1 / 12, tolera: 0.002, dice: "Eso es 1/λ, la tasa que llega en un paso. El límite es el doble." }, { valor: 6, tolera: 0.05, dice: "Está al revés: es 2 dividido por λ, no λ dividido por 2." }] }} />
                  <Numero id="p1b" c={{ etiqueta: "Con η = 0,1, ¿en cuántos pasos queda menos del 1 % de la distancia?", valor: 3, tolera: 0.01, bien: "0,2³ = 0,008, que es 0,8 %.", tipicos: [{ valor: 2, tolera: 0.01, dice: "0,2² = 0,04: todavía queda el 4 %." }, { valor: 4, tolera: 0.01, dice: "Ya alcanza uno antes: 0,2³ = 0,008." }] }} />
                </Problema>
              </div>
            </Capa>
            <Capa nivel={3} titulo="Problemas 2 y 3" detalle="la mejor tasa de un valle y el lema de descenso">
              <div className="tarjeta glass-card">
                <Problema
                  estrellas={2}
                  titulo="La mejor tasa para un valle"
                  enunciado="Un valle cuadrático tiene curvaturas μ = 1 y L = 9."
                  pistas={["La mejor tasa fija es 2 ÷ (μ + L).", "Aquí κ = 9. Calcula ρ* = (κ − 1) ÷ (κ + 1).", "Necesitas el primer t con ρ* elevado a t menor que 0,01: t ≥ ln 0,01 ÷ ln ρ*."]}
                  solucion={
                    <>
                      <p>η* = 2 ÷ 10 = 0,2 y ρ* = 8 ÷ 10 = 0,8.</p>
                      <p style={{ marginTop: 8 }}>ln 0,01 ÷ ln 0,8 = 20,6, así que hacen falta 21 pasos.</p>
                      <p style={{ marginTop: 8 }}>Con κ = 90 serían {num(Math.ceil(Math.log(0.01) / Math.log(89 / 91)))}: diez veces más κ pide unas diez veces más pasos.</p>
                    </>
                  }
                >
                  <Numero id="p2a" c={{ etiqueta: "¿Cuál es la mejor η fija?", valor: 0.2, tolera: 0.001, bien: "2 ÷ (1 + 9) = 0,2.", tipicos: [{ valor: 1 / 9, tolera: 0.002, dice: "Eso es 1/L: seguro, pero más lento. Con esa tasa el factor es 0,889." }, { valor: 2 / 9, tolera: 0.002, dice: "Eso es 2/L: el límite, no la mejor. Ahí el factor vale 1." }] }} />
                  <Numero id="p2b" c={{ etiqueta: "Con esa η, ¿cuántos pasos asegura el teorema 2 para quedar al 1 %?", valor: 21, tolera: 0.01, bien: "0,8²¹ = 0,0092.", tipicos: [{ valor: 20, tolera: 0.4, dice: "0,8²⁰ = 0,0115: le falta un paso." }, { valor: 20.6, tolera: 0.1, dice: "La cuenta está bien. Los pasos son enteros: redondea hacia arriba." }] }} />
                </Problema>
                <Problema
                  estrellas={3}
                  titulo="El lema de descenso, sin suponer una parábola"
                  enunciado={<>Ahora J puede ser el error de una red. Solo se pide que su gradiente no cambie muy de golpe: <M>{tex`\lVert\nabla J(u)-\nabla J(v)\rVert\le \Lmax\,\lVert u-v\rVert`}</M>. Demuestra que, con 0 {"<"} η {"<"} 2/L, el error nunca sube. Toca las líneas en orden.</>}
                  pistas={["Parte por integrar la derivada de J a lo largo del paso.", "Después acota esa integral con la condición sobre el gradiente.", "El último paso es reemplazar el desplazamiento por −η∇J(w) y juntar términos."]}
                  solucion={
                    <>
                      <p>El orden es: integrar a lo largo del paso, sumar y restar el gradiente en w, acotar con L, integrar u y reemplazar d = −η∇J(w).</p>
                      <p style={{ marginTop: 8 }}>El paréntesis final es positivo justo cuando η {"<"} 2/L: el mismo límite del teorema 1, ahora sin parábola.</p>
                      <p style={{ marginTop: 8 }}>Lo que cambia es la conclusión. Aquí solo sabes que el error no sube. No sabes si llegas a un mínimo.</p>
                      <p style={{ marginTop: 8 }}>En la figura 5 el error sí sube, así que ahí la condición no se cumple con ese L: la curvatura pasó del límite.</p>
                    </>
                  }
                >
                  <Ordena
                    lineas={[
                      { id: 3, c: <M>{tex`\textstyle\Bigl|\int_0^1[\nabla J(w+ud)-\nabla J(w)]\T d\;du\Bigr|\le\int_0^1 \Lmax\,u\,\lVert d\rVert^2\,du=\tfrac{\Lmax}{2}\lVert d\rVert^2`}</M>, lee: "El valor absoluto de la integral del cambio del gradiente por d es menor o igual que L medios por la norma de d al cuadrado", falla: "Acota una integral que todavía no aparece." },
                      { id: 1, c: <M>{tex`\textstyle J(w+d)-J(w)=\int_0^1\nabla J(w+ud)\T d\;du`}</M>, lee: "J de w más d, menos J de w, es la integral de 0 a 1 del gradiente en w más u d, por d", falla: "" },
                      { id: 5, c: <M>{tex`\textstyle J(w-\tasa\nabla J(w))\le J(w)-\tasa\left(1-\tfrac{\tasa\Lmax}{2}\right)\lVert\nabla J(w)\rVert^2`}</M>, lee: "J después del paso es menor o igual que J de w, menos eta por 1 menos eta L medios, por la norma del gradiente al cuadrado", falla: "Esa es la conclusión: antes hace falta la cota para un paso cualquiera." },
                      { id: 2, c: <M>{tex`\textstyle =\nabla J(w)\T d+\int_0^1[\nabla J(w+ud)-\nabla J(w)]\T d\;du`}</M>, lee: "Eso es igual al gradiente en w por d, más la integral del cambio del gradiente por d", falla: "Reescribe una igualdad que todavía no está." },
                      { id: 4, c: <M>{tex`\textstyle J(w+d)\le J(w)+\nabla J(w)\T d+\tfrac{\Lmax}{2}\lVert d\rVert^2`}</M>, lee: "J de w más d es menor o igual que J de w, más el gradiente en w por d, más L medios por la norma de d al cuadrado", falla: "Junta las líneas anteriores: todavía falta la cota de la integral." },
                    ]}
                  />
                </Problema>
              </div>
            </Capa>
          </section>

          <section className="bloque idea" id="referencias">
            <h2><span>Referencias</span></h2>
            <Referencias />
            <dl className="ficha-tecnica">
              <div><dt>Versión</dt><dd>Muestra 1, 1 de enero de 2027</dd></div>
              <div><dt>Datos</dt><dd>20.640 distritos de California, censo de 1990<Cita a="datos" /></dd></div>
              <div><dt>Código</dt><dd><code>lab/nivel-doctorado</code></dd></div>
              <div><dt>Números</dt><dd>Recalculados con NumPy antes de publicar</dd></div>
            </dl>
          </section>
        </div>
      </article>
    </Profundidad.Provider>
  );
}
