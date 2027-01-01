import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { camino1, type Distritos, enjambre, error1, pendiente1, pisoSgd, type Resumen, valle } from "../nucleo/descenso";
import { num, sig } from "../nucleo/numeros";
import { usarBorrador } from "../piezas/borrador";
import { Ec, M, tex, texB } from "../piezas/formula";
import { Grafico, type Marco, Punto } from "../piezas/Grafico";
import { usarViaje } from "../piezas/pelicula";
import { Pregunta } from "../piezas/practica";

// La lección para un ingeniero que ve el tema por primera vez: del problema formal al teorema, un resultado por pantalla.
// Regla: un símbolo se define en la pantalla donde aparece, y cada ecuación tiene su figura al lado.

const W0 = 5;
const TASA = 0.05;
type Dato = { d: Distritos; r: Resumen };
const AZUL = "var(--serie-1)";
const ROJO = "var(--serie-2)";
const ORO = "var(--serie-3)";
const traza = (g: Marco, f: (x: number) => number, de: number, a: number, n = 120) => Array.from({ length: n + 1 }, (_, i) => de + ((a - de) * i) / n).map((v, i) => `${i ? "L" : "M"}${g.X(v)} ${g.Y(f(v))}`).join("");

const Simbolos = ({ de }: { de: [string, ReactNode][] }) => (
  <dl className="simbolos">{de.map(([s, q]) => <div key={s}><dt><M>{s}</M></dt><dd>{q}</dd></div>)}</dl>
);
const Dice = ({ bien, children }: { bien?: boolean; children: ReactNode }) => <p className={`aviso ${bien ? "bien" : ""}`} aria-live="polite">{children}</p>;
const Cuenta = ({ children }: { children: ReactNode }) => <p className="cuenta-viva">{children}</p>;

function Mando({ nombre, v, de, a, paso, pon, dice }: { nombre: string; v: number; de: number; a: number; paso: number; pon: (v: number) => void; dice: string }) {
  return (
    <div className="mando">
      <span>{nombre}</span>
      <input type="range" className="rango" min={de} max={a} step={paso} value={v} aria-label={nombre} aria-valuetext={dice} style={{ "--p": `${(100 * (v - de)) / (a - de)}%` } as React.CSSProperties} onChange={(e) => pon(Number(e.target.value))} />
      <output>{dice}</output>
    </div>
  );
}

// ── 1. El problema ──────────────────────────────────────────────────────────────────────────────────────────
function Problema({ d, r }: Dato) {
  const [w, pon] = useState(W0);
  const puntos = useMemo(() => Array.from({ length: 300 }, (_, i) => i * Math.floor(d.n / 300)), [d]);
  const y = (x: number) => r.my + w * x;
  const J = error1(r, w);
  return (
    <>
      <Grafico x={{ de: -4, a: 8, titulo: "x: ingreso menos su promedio (10.000 USD)", corto: "x: ingreso centrado" }} y={{ de: 0, a: 500, titulo: "y: precio (miles de USD)" }} alto={280} describe="Cada punto es un distrito. La recta es la predicción con el peso elegido.">
        {(g) => (
          <g clipPath={g.corte}>
            {puntos.map((i) => <circle key={i} cx={g.X(r.xc[i])} cy={g.Y(d.y[i])} r={2.4} fill="var(--densidad)" opacity={0.5} />)}
            <line x1={g.X(-4)} y1={g.Y(y(-4))} x2={g.X(8)} y2={g.Y(y(8))} stroke={ROJO} strokeWidth={3.5} />
          </g>
        )}
      </Grafico>
      <Mando nombre="w" v={w} de={-20} a={90} paso={1} pon={pon} dice={num(w)} />
      <Cuenta>J({num(w)}) = <b>{num(J)}</b></Cuenta>
      <Dice bien={Math.abs(w - r.w) < 1}>{Math.abs(w - r.w) < 1 ? <><b>Ese es w*.</b> Lo encontraste a mano. Falta un método que sirva con millones de pesos.</> : "Mueve w y busca el J más chico."}</Dice>
      <p className="figura-pie">300 de {num(d.n)} distritos de California, censo de 1990. J usa todos.</p>
    </>
  );
}

// ── 2 a 4. La parábola, la pendiente y el paso ──────────────────────────────────────────────────────────────
function Parabola({ r, w, tangente, huella = [], minimo }: { r: Resumen; w: number; tangente?: boolean; huella?: number[]; minimo?: boolean }) {
  const J = (v: number) => error1(r, v) / 1000;
  const m = pendiente1(r, w) / 1000;
  return (
    <Grafico x={{ de: -5, a: 90, titulo: "w", marcas: [0, 20, 40, 60, 80] }} y={{ de: 5, a: 16, titulo: "J(w), en miles", marcas: [6, 8, 10, 12, 14, 16] }} alto={280} describe={`El error como función de w. En w = ${num(w, 1)} vale ${num(error1(r, w))}.`}>
      {(g) => (
        <>
          <g clipPath={g.corte}>
            <path d={traza(g, J, -5, 90)} fill="none" stroke={AZUL} strokeWidth={3} />
            {minimo && <path d={`M${g.X(r.w)} ${g.Y(J(r.w))}V${g.alto - g.aba}`} stroke={ORO} strokeWidth={2} strokeDasharray="5 5" />}
            {tangente && <line x1={g.X(w - 13)} x2={g.X(w + 13)} y1={g.Y(J(w) - 13 * m)} y2={g.Y(J(w) + 13 * m)} stroke={ROJO} strokeWidth={3.5} />}
            {huella.map((h, i) => <circle key={i} cx={g.X(h)} cy={g.Y(J(h))} r={4} fill="var(--tenue)" />)}
            <Punto x={g.X(w)} y={g.Y(J(w))} r={7} color={ROJO} />
          </g>
          {minimo && <text x={g.X(r.w) + 8} y={g.alto - g.aba - 8}>w*</text>}
        </>
      )}
    </Grafico>
  );
}

function Forma({ r }: Dato) {
  const [w, pon] = useState(W0);
  const e = w - r.w;
  return (
    <>
      <Parabola r={r} w={w} minimo />
      <Mando nombre="w" v={w} de={-5} a={90} paso={1} pon={pon} dice={num(w)} />
      <Cuenta>{num(r.ecm)} + ½ · {num(r.lambda, 2)} · ({num(e, 1)})² = <b>{num(error1(r, w))}</b></Cuenta>
    </>
  );
}

function Pendiente({ r }: Dato) {
  const [w, pon] = useState(W0);
  const m = pendiente1(r, w);
  return (
    <>
      <Parabola r={r} w={w} tangente minimo />
      <Mando nombre="w" v={w} de={-5} a={90} paso={1} pon={pon} dice={num(w)} />
      <Cuenta>J′({num(w)}) = {num(r.lambda, 2)} · ({num(w - r.w, 1)}) = <b>{num(m)}</b></Cuenta>
      <Dice>{Math.abs(w - r.w) < 1 ? "Casi 0: estás en el mínimo." : m < 0 ? "Negativa: J baja hacia la derecha. Conviene subir w." : "Positiva: J baja hacia la izquierda. Conviene bajar w."}</Dice>
    </>
  );
}

function Regla({ r }: Dato) {
  const TOPE = 10;
  const [n, setN] = useState(0);
  const c = useMemo(() => camino1(r, W0, TASA, TOPE), [r]);
  const [w, ir] = usarViaje(W0, 600);
  const va = (k: number) => { setN(k); ir(c[k]); };
  const k = Math.max(0, n - 1);
  return (
    <>
      <Parabola r={r} w={w} huella={c.slice(0, n)} tangente minimo />
      <div className="demo-pie">
        {n < TOPE ? <button type="button" className="boton-luz" onClick={() => va(n + 1)}>Dar un paso</button> : <button type="button" className="boton-luz" onClick={() => va(0)}>Empezar de nuevo</button>}
        <span className="cuenta">t = {n}</span>
      </div>
      <Cuenta>{n === 0 ? <>w₀ = <b>{num(W0)}</b></> : <>{num(c[k], 1)} − {num(TASA, 2)} · ({num(pendiente1(r, c[k]), 1)}) = <b>{num(c[n], 1)}</b></>}</Cuenta>
      <Dice>{n === 0 ? "Cada toque aplica la ecuación una vez." : n < 4 ? "Mira la pendiente: se achica, y con ella el paso." : "La tasa no cambió. El paso se achica porque J′ tiende a 0."}</Dice>
    </>
  );
}

// ── 5. La dinámica del error ────────────────────────────────────────────────────────────────────────────────
const LINEAS = [
  { f: texB`\err{t+1} = \err{t} - \tasa\, \pendu{w_t}`, que: "Resta w* a ambos lados de la regla." },
  { f: texB`\err{t+1} = \err{t} - \tasa\,\curv\,\err{t}`, que: "Reemplaza la pendiente: J′ = λ·e." },
  { f: texB`\err{t+1} = (1-\tasa\curv)\,\err{t}`, que: "Factoriza. Cada paso multiplica por el mismo número." },
  { f: texB`\err{t} = (1-\tasa\curv)^{t}\,\err{0}`, que: "Aplícalo t veces. Es una progresión geométrica." },
];
function Dinamica({ r }: Dato) {
  const [k, setK] = useState(1);
  const c = useMemo(() => camino1(r, W0, TASA, 12).map((w) => w - r.w), [r]);
  const fac = 1 - TASA * r.lambda;
  const hasta = k < 3 ? 1 : 12;
  return (
    <>
      <ol className="derivacion">
        {LINEAS.slice(0, k).map((l, i) => <li key={i} className="entra" data-ahora={i === k - 1 ? "" : undefined}><Ec>{l.f}</Ec><p>{l.que}</p></li>)}
      </ol>
      <div className="demo-pie">
        {k < LINEAS.length ? <button type="button" className="boton-luz" onClick={() => setK(k + 1)}>Línea siguiente</button> : <button type="button" className="pill" onClick={() => setK(1)}>Repetir la demostración</button>}
        <span className="cuenta">Línea {k} de {LINEAS.length}</span>
      </div>
      <Grafico x={{ de: 0, a: 12, titulo: "t (pasos)", marcas: [0, 2, 4, 6, 8, 10, 12] }} y={{ de: -40, a: 5, titulo: "e = w − w*" }} alto={230} describe="La distancia al mínimo en cada paso se acerca a cero.">
        {(g) => (
          <g clipPath={g.corte}>
            <line x1={g.X(0)} x2={g.X(12)} y1={g.Y(0)} y2={g.Y(0)} stroke={ORO} strokeWidth={2} strokeDasharray="5 5" />
            {k === 4 && <path d={traza(g, (t) => c[0] * fac ** t, 0, 12)} fill="none" stroke={AZUL} strokeWidth={3} />}
            {c.slice(0, hasta + 1).map((e, t) => (
              <g key={t}>
                {k > 1 && <line x1={g.X(t)} x2={g.X(t)} y1={g.Y(0)} y2={g.Y(e)} stroke={AZUL} strokeWidth={2} opacity={0.5} />}
                <Punto x={g.X(t)} y={g.Y(e)} color={ROJO} />
              </g>
            ))}
          </g>
        )}
      </Grafico>
      <Cuenta>Aquí 1 − ηλ = 1 − {num(TASA, 2)} · {num(r.lambda, 2)} = <b>{num(fac, 2)}</b></Cuenta>
    </>
  );
}

// ── 6. El teorema ───────────────────────────────────────────────────────────────────────────────────────────
function Teorema({ r }: Dato) {
  const [eta, pon] = useState(TASA);
  const f = 1 - eta * r.lambda;
  const c = camino1(r, W0, eta, 14).map((w) => w - r.w);
  const caso = Math.abs(f) >= 1 ? 2 : f < 0 ? 1 : 0;
  return (
    <>
      <div className="par">
        <Grafico iguales x={{ de: -1.3, a: 1.3, titulo: "Parte real", marcas: [-1, 0, 1] }} y={{ de: -1.3, a: 1.3, titulo: "El polo, 1 − ηλ", marcas: [-1, 0, 1] }} alto={250} describe={`El polo está en ${num(f, 2)}. El círculo unitario marca el límite de estabilidad.`}>
          {(g) => (
            <>
              <circle cx={g.X(0)} cy={g.Y(0)} r={Math.abs(g.X(1) - g.X(0))} fill="var(--suave)" stroke={AZUL} strokeWidth={2.5} />
              <line x1={g.X(-1.3)} x2={g.X(1.3)} y1={g.Y(0)} y2={g.Y(0)} className="eje" />
              <path d={`M${g.X(f) - 7} ${g.Y(0) - 7}l14 14M${g.X(f) + 7} ${g.Y(0) - 7}l-14 14`} stroke={ROJO} strokeWidth={4} strokeLinecap="round" />
            </>
          )}
        </Grafico>
        <Grafico x={{ de: 0, a: 14, titulo: "t (pasos)", marcas: [0, 4, 8, 12] }} y={{ de: -80, a: 80, titulo: "e(t)" }} alto={250} describe="La distancia al mínimo en cada paso, con esta tasa.">
          {(g) => (
            <g clipPath={g.corte}>
              <line x1={g.X(0)} x2={g.X(14)} y1={g.Y(0)} y2={g.Y(0)} stroke={ORO} strokeWidth={2} strokeDasharray="5 5" />
              <path d={c.map((e, t) => `${t ? "L" : "M"}${g.X(t)} ${g.Y(Math.max(-900, Math.min(900, e)))}`).join("")} fill="none" stroke={AZUL} strokeWidth={2.5} />
              {c.map((e, t) => Math.abs(e) < 90 && <Punto key={t} x={g.X(t)} y={g.Y(e)} r={5} color={ROJO} />)}
            </g>
          )}
        </Grafico>
      </div>
      <Mando nombre="η" v={eta} de={0.01} a={0.31} paso={0.01} pon={pon} dice={num(eta, 2)} />
      <Cuenta>1 − {num(eta, 2)} · {num(r.lambda, 2)} = <b>{num(f, 2)}</b></Cuenta>
      <Dice bien={caso < 2}>{caso === 0 ? <><b>Converge sin oscilar.</b> El polo está entre 0 y 1.</> : caso === 1 ? <><b>Converge oscilando.</b> El polo es negativo, pero sigue dentro del círculo.</> : <><b>Diverge.</b> El polo salió del círculo: η pasó de 2/λ = {num(2 / r.lambda, 3)}.</>}</Dice>
    </>
  );
}

// ── 7. Muchos pesos ─────────────────────────────────────────────────────────────────────────────────────────
const KAPAS = [1, 10, 100];
function Condicion({ r }: Dato) {
  const [meta, setMeta] = useState(10);
  const [logK, ir] = usarViaje(1, 800);
  const k = 10 ** logK;
  const eta = 2 / (1 + k);
  const c = Array.from({ length: 30 }).reduce<[number, number][]>((a) => { const [p, q] = a[a.length - 1]; return [...a, [p * (1 - eta), q * (1 - eta * k)]]; }, [[-1, 0.55]]);
  const rho = (meta - 1) / (meta + 1);
  const pasos = meta === 1 ? 1 : Math.ceil(Math.log(0.01) / Math.log(rho));
  return (
    <>
      <Grafico iguales x={{ de: -1.15, a: 1.15, titulo: "e₁: dirección plana (μ)", marcas: [-1, 0, 1] }} y={{ de: -0.75, a: 0.75, titulo: "e₂: dirección empinada (L)", marcas: [-0.5, 0, 0.5] }} alto={290} describe={`Curvas de nivel con número de condición ${meta} y el camino del descenso.`}>
        {(g) => (
          <g clipPath={g.corte}>
            {[0.25, 0.5, 0.75, 1, 1.3].map((a) => <ellipse key={a} cx={g.X(0)} cy={g.Y(0)} rx={g.X(a) - g.X(0)} ry={(g.X(a) - g.X(0)) / Math.sqrt(k)} fill="none" stroke={AZUL} strokeWidth={1.8} opacity={0.65} />)}
            <path d={c.map(([p, q], i) => `${i ? "L" : "M"}${g.X(p)} ${g.Y(q)}`).join("")} fill="none" stroke={ROJO} strokeWidth={2.5} />
            {c.slice(0, 12).map(([p, q], i) => <Punto key={i} x={g.X(p)} y={g.Y(q)} r={4.5} color={ROJO} />)}
          </g>
        )}
      </Grafico>
      <div className="demo-pie" role="group" aria-label="Número de condición">
        {KAPAS.map((v) => <button key={v} type="button" className="pill" aria-pressed={meta === v} onClick={() => { setMeta(v); ir(Math.log10(v)); }}>κ = {v}</button>)}
      </div>
      <Cuenta>ρ* = {num(meta - 1)}/{num(meta + 1)} = {num(rho, 2)} · bajar al 1 %: <b>{num(pasos)} {pasos === 1 ? "paso" : "pasos"}</b></Cuenta>
      <Dice>En estos datos, estandarizar las columnas baja κ de {num(valle(r, 0, 0).kappa)} a {num(valle(r, 1, 1).kappa)}.</Dice>
    </>
  );
}

// ── 8. SGD ──────────────────────────────────────────────────────────────────────────────────────────────────
const LOTES = [10, 40, 160];
function Ruido({ r }: Dato) {
  const [B, setB] = useState(10);
  const [mitad, setMitad] = useState(false);
  const eta = mitad ? TASA / 2 : TASA;
  const N = 120;
  const media = useMemo(() => enjambre(r, [100 - r.my, W0 - r.w], eta, B, N, null, 60, 7).media, [r, eta, B]);
  const piso = useMemo(() => pisoSgd(r, eta, B), [r, eta, B]);
  return (
    <>
      <Grafico x={{ de: 0, a: N, titulo: "t (pasos)" }} y={{ de: 1, a: 100000, log: true, titulo: "J(w) − J(w*), promedio de 60 corridas", corto: "J − J*, promedio" }} alto={280} describe={`El error que sobra baja y se estanca cerca de ${sig(piso, 2)}.`}>
        {(g) => (
          <g clipPath={g.corte}>
            <line x1={g.X(0)} x2={g.X(N)} y1={g.Y(piso)} y2={g.Y(piso)} stroke={ORO} strokeWidth={2.5} strokeDasharray="6 5" />
            <path d={Array.from(media, (v, t) => `${t ? "L" : "M"}${g.X(t)} ${g.Y(Math.max(v, 0.5))}`).join("")} fill="none" stroke={AZUL} strokeWidth={2.5} />
          </g>
        )}
      </Grafico>
      <div className="demo-pie" role="group" aria-label="Tamaño del lote y tasa">
        {LOTES.map((v) => <button key={v} type="button" className="pill" aria-pressed={B === v} onClick={() => setB(v)}>B = {v}</button>)}
        <button type="button" className="pill" aria-pressed={mitad} onClick={() => setMitad(!mitad)}>η a la mitad</button>
      </div>
      <Cuenta>Piso que predice la teoría: <b>{sig(piso, 3)}</b></Cuenta>
      <Dice>La línea punteada es el piso. Cuadruplica B o baja η, y mira cuánto cae.</Dice>
    </>
  );
}

// ── 9. Sin convexidad ───────────────────────────────────────────────────────────────────────────────────────
const nc = (w: number) => w ** 4 / 4 - 1.5 * w * w + 0.5 * w;
const ncG = (w: number) => w ** 3 - 3 * w + 0.5;
const PARTIDAS = [{ t: "w₀ = −0,2", w: -0.2, que: <><b>Llega al mínimo global.</b> Fue suerte de la partida, no mérito del método.</> }, { t: "w₀ = 0,5", w: 0.5, que: <><b>Se queda en un mínimo local.</b> La pendiente es 0 y el método no distingue.</> }];
function Red() {
  const [i, setI] = useState<number | null>(null);
  const [t, ir] = usarViaje(0, 2600);
  const c = Array.from({ length: 30 }).reduce<number[]>((a) => [...a, a[a.length - 1] - 0.1 * ncG(a[a.length - 1])], [PARTIDAS[i ?? 0].w]);
  const k = Math.min(29, Math.floor(t));
  const w = c[k] + (c[k + 1] - c[k]) * (t - k);
  return (
    <>
      <Grafico x={{ de: -2.5, a: 2.5, titulo: "w", marcas: [-2, -1, 0, 1, 2] }} y={{ de: -5, a: 2, titulo: "J(w), función de ejemplo" }} alto={280} describe="Una función con dos mínimos. El descenso termina en uno u otro según dónde parte.">
        {(g) => (
          <g clipPath={g.corte}>
            <path d={traza(g, nc, -2.5, 2.5)} fill="none" stroke={AZUL} strokeWidth={3} />
            {c.slice(0, k + 1).map((v, j) => <circle key={j} cx={g.X(v)} cy={g.Y(nc(v))} r={3.5} fill="var(--tenue)" />)}
            <Punto x={g.X(w)} y={g.Y(nc(w))} r={7} color={ROJO} />
          </g>
        )}
      </Grafico>
      <div className="demo-pie" role="group" aria-label="Punto de partida">
        {PARTIDAS.map((p, j) => <button key={p.t} type="button" className="pill" aria-pressed={i === j} onClick={() => { setI(j); ir(0, true); ir(30); }}>{p.t}</button>)}
      </div>
      <Dice>{i === null ? "Dos partidas cercanas. ¿Terminan en el mismo lugar?" : t >= 30 ? PARTIDAS[i].que : "Bajando…"}</Dice>
    </>
  );
}

const Comprobar = () => (
  <>
    <Pregunta pregunta="J es cuadrática con λ = 10 y usas η = 0,15. ¿Qué hace e(t)?" buena={1} opciones={[
      { t: "Converge sin oscilar", porque: "El factor es 1 − 1,5 = −0,5. Es negativo, así que cambia de signo en cada paso." },
      { t: "Converge oscilando", porque: "El factor es −0,5: cambia de signo y su tamaño es menor que 1." },
      { t: "Diverge", porque: "El límite es 2/λ = 0,2, y 0,15 está por debajo." },
    ]} />
    <Pregunta pregunta="El error baja rápido y después casi no avanza. Una columna está en metros y otra en milímetros. ¿Qué sospechas?" buena={2} opciones={[
      { t: "η es muy grande", porque: "Con η sobre el límite, el error crece; no se estanca." },
      { t: "Faltan datos", porque: "La cantidad de datos no explica por qué el camino es lento." },
      { t: "κ es muy grande", porque: "Escalas muy distintas dan curvaturas muy distintas. Estandariza." },
    ]} />
    <Pregunta pregunta="Entrenas con SGD y η fija. El error se estanca sobre el mínimo. ¿Qué lo baja?" buena={0} opciones={[
      { t: "Bajar η de a poco", porque: "El piso es proporcional a η ÷ B." },
      { t: "Dar más pasos con la misma η", porque: "Ya estás en el piso: más pasos dan vueltas a la misma altura." },
      { t: "Achicar el lote", porque: "Eso agranda el ruido, y con él el piso." },
    ]} />
  </>
);

const Cierre = () => (
  <>
    <div className="apila tabla-caja">
      <table>
        <thead><tr><th scope="col">Resultado</th><th scope="col">Qué dice</th><th scope="col">Para qué lo usas</th></tr></thead>
        <tbody>
          <tr><td><M>{tex`0<\tasa<2/\curv`}</M></td><td data-t="Dice">El rango de tasas que converge</td><td data-t="Lo usas">El error explota: baja η</td></tr>
          <tr><td><M>{tex`\rho^{*}=\tfrac{\kap-1}{\kap+1}`}</M></td><td data-t="Dice">Qué tan rápido, en el mejor caso</td><td data-t="Lo usas">Va lento: estandariza</td></tr>
          <tr><td><M>{tex`\text{piso}\propto\tasa/B`}</M></td><td data-t="Dice">Hasta dónde baja el SGD</td><td data-t="Lo usas">Se estanca: baja η o sube B</td></tr>
          <tr><td><M>{tex`\pend{w}\to 0`}</M></td><td data-t="Dice">Lo que queda sin convexidad</td><td data-t="Lo usas">Prueba varias partidas</td></tr>
        </tbody>
      </table>
    </div>
    <p className="texto"><b>Sigue:</b> las demostraciones del caso con muchos pesos y del piso del SGD, el laboratorio, los problemas y un paper de 2021.</p>
    <div className="demo-pie"><a className="boton-luz" href="#fondo">Abrir las demostraciones y el paper</a></div>
  </>
);

type Pantalla = { t: string; clave: string; teoria?: ReactNode; figura: ReactNode; sirve?: string };

export function Clase({ d, r }: Dato) {
  const x = { d, r };
  const pantallas: Pantalla[] = [
    {
      t: "El problema: minimizar J", clave: "Entrenar un modelo es buscar los pesos que hacen mínima una función de error.",
      teoria: <><Ec>{texB`\min_{w}\; J(w)=\frac{1}{n}\sum_{i=1}^{n}\bigl(\underbrace{b+w\,x_i}_{\text{predicción}}-y_i\bigr)^2`}</Ec>
        <Simbolos de={[[tex`x_i,\;y_i`, "dato i: ingreso (menos su promedio) y precio"], [tex`w`, "peso: lo que se aprende"], [tex`b`, `precio promedio, ${num(r.my)}; aquí queda fijo`], [tex`n`, `${num(r.n)} distritos`]]} /></>,
      figura: <Problema {...x} />, sirve: "Cambia la recta por una red y el problema es el mismo, con millones de w.",
    },
    {
      t: "J es una parábola", clave: "Al desarrollar el cuadrado quedan tres números: el mínimo, dónde está y la curvatura.",
      teoria: <><Ec>{texB`J(w)=J(\opt{w})+\tfrac12\,\curv\,(w-\opt{w})^2`}</Ec>
        <Simbolos de={[[tex`\opt{w}`, `peso óptimo: ${num(r.w, 1)}`], [tex`\curv=J''`, `curvatura: 2 · varianza de x = ${num(r.lambda, 2)}`], [tex`J(\opt{w})`, `error que no se puede quitar: ${num(r.ecm)}`]]} /></>,
      figura: <Forma {...x} />, sirve: "λ va a decidir qué tasas de aprendizaje funcionan.",
    },
    {
      t: "La derivada dice hacia dónde", clave: "Es proporcional a la distancia que falta para llegar al mínimo.",
      teoria: <><Ec>{texB`\pendu{w}=\curv\,(w-\opt{w})`}</Ec>
        <Simbolos de={[[tex`\pendu{w}`, "derivada de J: pendiente de la tangente"]]} />
        <p className="aviso">Con muchos pesos hay una derivada por peso. Juntas forman el <b>gradiente</b>, <M>{tex`\pend{w}`}</M>: la dirección en que J más crece.</p></>,
      figura: <Pendiente {...x} />, sirve: "Se calcula en un punto, sin conocer la curva entera. En una red lo hace backpropagation.",
    },
    {
      t: "La regla de actualización", clave: "Descenso de gradiente: avanzar en contra de la derivada, una y otra vez.",
      teoria: <><Ec>{texB`w_{t+1}=w_t-\tasa\,\pendu{w_t}`}</Ec>
        <Simbolos de={[[tex`t`, "número de paso"], [tex`\tasa`, `tasa de aprendizaje: la eliges tú; aquí ${num(TASA, 2)}`]]} /></>,
      figura: <Regla {...x} />, sirve: "SGD, momentum y Adam son variaciones de esta línea.",
    },
    {
      t: "Cómo evoluciona el error", clave: "Demostremos que la distancia al mínimo sigue una progresión geométrica.",
      teoria: <Simbolos de={[[tex`\err{t}=w_t-\opt{w}`, "distancia al mínimo en el paso t"]]} />,
      figura: <Dinamica {...x} />, sirve: "Todo el comportamiento queda en un solo número: 1 − ηλ.",
    },
    {
      t: "Teorema: cuándo converge", clave: "Es un sistema lineal discreto de primer orden. Su polo es 1 − ηλ, y es estable dentro del círculo unitario.",
      teoria: <><Ec>{texB`\begin{aligned}\err{t}\to 0&\iff|1-\tasa\curv|<1\\[4pt]&\iff 0<\tasa<\frac{2}{\curv}\end{aligned}`}</Ec>
        <p className="aviso"><b>Supone</b> J cuadrática, λ {">"} 0, η fija y que no partes en w*. Con η = 1/λ el polo es 0: llega en un paso.</p></>,
      figura: <Teorema {...x} />, sirve: "Si tu error explota, lo primero es bajar η.",
    },
    {
      t: "Con muchos pesos manda κ", clave: "En cada dirección propia del hessiano rige el mismo teorema, con su propia curvatura.",
      teoria: <><Ec>{texB`\tasam=\frac{2}{\mumin+\Lmax}\qquad\rho^{*}=\frac{\kap-1}{\kap+1}`}</Ec>
        <Simbolos de={[[tex`\mumin,\;\Lmax`, "curvatura más chica y más grande: valores propios del hessiano"], [tex`\kap=\Lmax/\mumin`, "número de condición"], [tex`\rho^{*}`, "factor por paso con la mejor tasa fija"]]} /></>,
      figura: <Condicion {...x} />, sirve: "Por eso se estandariza, y por eso existen momentum y Adam.",
    },
    {
      t: "SGD: el gradiente con ruido", clave: "Con un lote, el gradiente es correcto en promedio, pero ruidoso. El error deja de bajar en un piso.",
      teoria: <><Ec>{texB`\E[J(w_t)]-J(\opt{w})\to\frac{\tasa}{4B}\operatorname{tr}(C)+O(\tasa^2)`}</Ec>
        <Simbolos de={[[tex`B`, "tamaño del lote"], [tex`C`, "covarianza del gradiente de un dato, en el mínimo"], [tex`\E`, "valor esperado sobre los sorteos"]]} /></>,
      figura: <Ruido {...x} />, sirve: "Por eso se baja η durante el entrenamiento.",
    },
    {
      t: "Y en una red, ¿qué queda?", clave: "J ya no es convexa. Se pierde la garantía de llegar al mínimo global.",
      teoria: <><Ec>{texB`\begin{aligned}J(w_{t+1})\le{}& J(w_t)\\&-\tasa\Bigl(1-\frac{\tasa\Lmax}{2}\Bigr)\lVert\pend{w_t}\rVert^2\end{aligned}`}</Ec>
        <p className="aviso"><b>Lema de descenso.</b> Si la curvatura no pasa de L y 0 {"<"} η {"<"} 2/L, el error no sube. Con J acotada por abajo, el gradiente tiende a 0.</p></>,
      figura: <Red />, sirve: "Gradiente 0 no significa óptimo: puede ser un mínimo local o un punto de silla.",
    },
    { t: "Comprueba", clave: "Tres diagnósticos, como en un entrenamiento real.", figura: <Comprobar /> },
    { t: "Lo que te llevas", clave: "Cuatro resultados y cuándo usar cada uno.", figura: <Cierre /> },
  ];
  const [guardada, setGuardada] = usarBorrador("clase", "0");
  const i = Math.min(pantallas.length - 1, Math.max(0, Number(guardada) || 0));
  const titulo = useRef<HTMLHeadingElement>(null);
  const movio = useRef(false);
  useEffect(() => {
    if (!movio.current) return;
    titulo.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [i]);
  const ir = (k: number) => {
    movio.current = true;
    setGuardada(String(k));
  };
  const p = pantallas[i];
  return (
    <article className="glass-reader lectura clase" id="clase">
      <div className="clase-avance">
        <span>Descenso de gradiente</span>
        <span>{i + 1} de {pantallas.length}</span>
        <progress max={pantallas.length} value={i + 1} aria-label="Avance de la lección" />
      </div>
      <section className="clase-pantalla entra" key={i}>
        <h1 ref={titulo} tabIndex={-1}>{p.t}</h1>
        <p className="clave">{p.clave}</p>
        <div className={p.teoria ? "clase-lados" : ""}>
          {p.teoria && <div>{p.teoria}</div>}
          <div className="clase-figura">{p.figura}</div>
        </div>
        {p.sirve && <p className="sirve"><b>Para qué sirve.</b> {p.sirve}</p>}
      </section>
      <nav className="clase-pie" aria-label="Pantallas de la lección">
        <button type="button" className="pill" disabled={i === 0} onClick={() => ir(i - 1)}>Atrás</button>
        {i < pantallas.length - 1 ? <button type="button" className="boton-luz" onClick={() => ir(i + 1)}>Siguiente</button> : <button type="button" className="pill" onClick={() => ir(0)}>Verla otra vez</button>}
      </nav>
    </article>
  );
}
