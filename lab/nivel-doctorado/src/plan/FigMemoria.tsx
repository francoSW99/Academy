import { Fragment, useState } from "react";
import { trazo } from "../nucleo/escalas";
import { num } from "../nucleo/numeros";
import { M, tex } from "../piezas/formula";
import { Grafico, Punto, Tabla } from "../piezas/Grafico";
import { Transporte, usarPelicula } from "../piezas/pelicula";
import { Vista } from "./Vista";

// OPT-13B, de su archivo de configuración: 40 capas, 5.120 números por token, 2.048 tokens de contexto y 2 bytes por número.
const CAPAS = 40;
const ANCHO = 5120;
const TOKENS = 2048;
export const POR_TOKEN = 2 * CAPAS * ANCHO * 2;
const PESOS = 26;
const GPU = 40;
const gb = (conversaciones: number, tokens: number) => (POR_TOKEN * tokens * conversaciones) / 1e9;
export const caben = Math.floor((GPU - PESOS) / gb(1, TOKENS));

/** AI Engineering con el mismo molde: una fórmula, su cuenta y el límite que explica. */
export function FigMemoria() {
  const [n, setN] = useState(9);
  const p = usarPelicula(TOKENS, TOKENS / 3.6);
  const usada = PESOS + gb(n, p.t);
  const choque = (GPU - PESOS) / gb(n, 1);
  const llena = usada > GPU;
  const techo = Math.max(44, Math.ceil((PESOS + gb(n, TOKENS) + 2) / 4) * 4);
  return (
    <Vista
      etiqueta="AI Engineering"
      titulo="Cuántas conversaciones caben en una GPU"
      pie={
        <>
          <b>Datos:</b> OPT-13B en 16 bits sobre una GPU de 40 GB, donde los pesos ocupan 26. No cuenta lo demás que guarda el programa, así que en la práctica caben menos.
        </>
      }
      tabla={
        <Tabla
          titulo="Memoria según cuántas conversaciones hay"
          cabeza={["Conversaciones", "KV cache al llegar a 2.048 tokens", "Total con los pesos", "¿Cabe en 40 GB?"]}
          filas={[1, 2, 4, 8, 9, 12, 16].map((c) => [c, `${num(gb(c, TOKENS), 1)} GB`, `${num(PESOS + gb(c, TOKENS), 1)} GB`, PESOS + gb(c, TOKENS) <= GPU ? "Sí" : "No"])}
        />
      }
    >
      <div ref={p.caja}>
        <div className="viva" role="group" aria-label={`2 por 40 capas por 5.120 por 2 bytes por ${num(p.t)} tokens por ${n} conversaciones son ${num(gb(n, p.t), 1)} gigabytes`}>
          {([
            [tex`2`, "2", "clave y valor"],
            [tex`L`, "40", "capas"],
            [tex`d`, "5.120", "ancho"],
            [tex`b`, "2", "bytes"],
            [tex`T`, num(p.t), "tokens"],
            [tex`n`, String(n), "charlas"],
          ] as const).map(([f, v, nombre], i) => (
            <Fragment key={nombre}>
              {i > 0 && <span className="signo"><M>{tex`\cdot`}</M><span className="valor">·</span></span>}
              <span className={i === 4 ? "activa" : undefined}><M>{f}</M><span className="valor" style={i === 4 ? { minWidth: "5.2ch", textAlign: "center" } : undefined}>{v}</span><span className="nombre">{nombre}</span></span>
            </Fragment>
          ))}
        </div>
        <div className="paneles ancho-izq">
          <div>
            <p className="panel-titulo">La memoria crece con cada token <span>{num(usada, 1)} de 40 GB</span></p>
            <Grafico
              x={{ de: 0, a: TOKENS, titulo: "Tokens de cada conversación", marcas: [0, 512, 1024, 1536, 2048] }}
              y={{ de: 0, a: techo, titulo: "Memoria usada (GB)", marcas: [0, 10, 20, 30, 40, ...(techo >= 50 ? [50] : [])] }}
              alto={290}
              describe={`Memoria usada por ${n} conversaciones: ${num(usada, 1)} GB de 40`}
              salto={128}
              lectura={(x) => ({ en: x, titulo: `${num(x)} tokens`, filas: [{ nombre: "GB en total", valor: num(PESOS + gb(n, x), 1), color: "var(--serie-1)" }, { nombre: "GB de KV cache", valor: num(gb(n, x), 1) }] })}
            >
              {(g) => {
                const hasta = Math.max(1, p.t);
                const corte = Math.min(hasta, choque);
                return (
                  <>
                    <rect x={g.X(0)} width={g.X(TOKENS) - g.X(0)} y={g.Y(PESOS)} height={g.Y(0) - g.Y(PESOS)} fill="var(--tenue)" fillOpacity={0.16} />
                    <text className="rotulo halo" x={g.X(0) + 12} y={g.Y(13) + 5}>pesos del modelo: 26 GB</text>
                    <path d={`${trazo([[g.X(0), g.Y(PESOS)], [g.X(corte), g.Y(PESOS + gb(n, corte))], [g.X(corte), g.Y(PESOS)]])}Z`} fill="var(--serie-1)" fillOpacity={0.3} />
                    {hasta > choque && <path d={`${trazo([[g.X(choque), g.Y(GPU)], [g.X(hasta), g.Y(PESOS + gb(n, hasta))], [g.X(hasta), g.Y(GPU)]])}Z`} fill="var(--falso)" fillOpacity={0.35} />}
                    <line className="referencia" x1={g.X(0)} x2={g.X(TOKENS)} y1={g.Y(PESOS)} y2={g.Y(PESOS + gb(n, TOKENS))} />
                    <line x1={g.X(0)} x2={g.X(TOKENS)} y1={g.Y(GPU)} y2={g.Y(GPU)} stroke="var(--tinta)" strokeWidth={1.5} />
                    <text className="rotulo halo" x={g.X(0) + 12} y={g.Y(GPU) - 8}>límite de la GPU: 40 GB</text>
                    <line x1={g.X(0)} x2={g.X(hasta)} y1={g.Y(PESOS)} y2={g.Y(PESOS + gb(n, hasta))} stroke="var(--serie-1)" strokeWidth={3} strokeLinecap="round" />
                    <Punto x={g.X(hasta)} y={g.Y(PESOS + gb(n, hasta))} r={7} color={llena ? "var(--falso)" : "var(--tinta)"} />
                  </>
                );
              }}
            </Grafico>
          </div>
          <div>
            <p className="regimen">{PESOS + gb(n, TOKENS) <= GPU ? "Caben todas." : "No caben todas."}</p>
            <p style={{ color: "var(--tinta-2)", fontSize: 16, maxWidth: "46ch" }}>
              {PESOS + gb(n, TOKENS) <= GPU
                ? `Con ${n} ${n === 1 ? "conversación" : "conversaciones"} de 2.048 tokens sobran ${num(GPU - PESOS - gb(n, TOKENS), 1)} GB.`
                : `Con ${n} conversaciones, la memoria alcanza hasta el token ${num(Math.floor(choque))}. Después hay que cortar, esperar o comprimir.`}
            </p>
            <dl className="lecturas" style={{ marginTop: 12 }}>
              <div><dt>Cada token ocupa</dt><dd>{num(POR_TOKEN)} bytes</dd></div>
              <div><dt>Cada conversación llena</dt><dd>{num(gb(1, TOKENS), 2)} GB</dd></div>
              <div><dt>Máximo a la vez</dt><dd>{caben}</dd></div>
            </dl>
            <div className="control" style={{ marginTop: 14 }}>
              <label htmlFor="charlas">Conversaciones a la vez <output>{n}</output></label>
              <input id="charlas" type="range" className="rango" min={1} max={16} step={1} value={n} style={{ "--p": `${(100 * (n - 1)) / 15}%` } as React.CSSProperties} onChange={(e) => setN(Number(e.target.value))} />
            </div>
          </div>
        </div>
        <Transporte p={p} dice={`token ${num(p.t)}`} salto={256} />
      </div>
    </Vista>
  );
}
