// Mide, en el sitio publicado, qué hace el dibujo de cada escena al cambiar de paso: salta, se mueve o queda quieto.
//   node pruebas/movimiento.mjs     → escribe datos/movimiento.json (un minuto, con Playwright y Chromium)
// Toca cada paso y mira el dibujo en todos los cuadros siguientes. Si pasa de una forma a otra sin cuadros del medio, salta.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const SITIO = "https://academy.woorky.app/es/";
const ML = "mapa-del-ml ml-engineer-o-data-scientist proyecto-de-punta-a-punta herramientas-del-ml repaso-datos algebra-lineal derivadas-y-gradientes descenso-de-gradiente entropia-y-perdidas probabilidad-para-ml maxima-verosimilitud bayes-y-modelos-generativos sesgo-varianza repaso-inferencia".split(" ");
const LLM = "como-funciona-un-llm";
// Sin tarjeta gráfica, el desenfoque y las sombras dejan 4 cuadros por paso. Sin ellos salen más de 40, que es lo que hace falta.
const LIVIANO = "*,*::before,*::after{backdrop-filter:none!important;filter:none!important;box-shadow:none!important;text-shadow:none!important}body,body *{visibility:hidden}.mide,.mide *{visibility:visible}body{background:#111!important}";

/** Corre dentro de la página: toca el paso k de una escena y dice qué hizo el dibujo. */
const mide = (el, k) => new Promise((listo) => {
  const pasos = el.querySelector("div[role=group],ol,[role=tablist]");
  const boton = pasos?.querySelectorAll("button")[k];
  if (!boton) return listo(null); // la escena cambió de opciones al responder: no es un cambio de paso
  const avance = new Set([...pasos.parentElement.children].filter((x) => x !== pasos && x.matches("span[aria-hidden]")));
  const ajena = (x) => x.closest("button") || pasos.contains(x) || x.contains(pasos) || avance.has(x);
  const formas = () => [...el.querySelectorAll("svg rect,svg circle,svg ellipse,svg line,svg path,svg polygon,svg polyline,canvas,img,[style*=width],[style*=height],[style*=left],[style*=top],[style*=transform],[style*=flex]")].filter((x) => !ajena(x));
  const lugar = (lista) => lista.slice(0, 700).map((x) => {
    const c = x.getBoundingClientRect();
    const o = x.ownerSVGElement?.getBoundingClientRect();
    const medidas = o ? [c.x - o.x, c.y - o.y, c.width, c.height] : [c.width, c.height];
    return medidas.map(Math.round).join() + (o ? (x.getAttribute("d") ?? "") + (x.getAttribute("points") ?? "") : "");
  }).join(";");
  const tinta = (lista) => lista.slice(0, 1500).map((x) => { const s = getComputedStyle(x); return s.fill + s.stroke + s.opacity + s.backgroundColor; }).join(";");
  const linea = () => [...avance].map((x) => Math.round(x.getBoundingClientRect().width)).join();
  const antes = { lugar: lugar(formas()), tinta: tinta(formas()), texto: el.innerText, linea: linea() };
  const vistos = new Set();
  let cuadros = 0;
  const parte = performance.now();
  boton.click();
  const cuadro = () => {
    cuadros++;
    vistos.add(lugar(formas()));
    if (performance.now() - parte < 620) return requestAnimationFrame(cuadro);
    const fin = lugar(formas());
    const medio = [...vistos].filter((v) => v !== antes.lugar && v !== fin).length;
    const que = fin !== antes.lugar ? (medio > 1 ? "mueve" : "salta") : tinta(formas()) !== antes.tinta ? "color" : linea() !== antes.linea ? "linea" : el.innerText !== antes.texto ? "texto" : "nada";
    listo({ que, cuadros });
  };
  requestAnimationFrame(cuadro);
});

const navegador = await chromium.launch();
const cola = [...ML, LLM];
const sale = {};
const cuadros = [];
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let id; (id = cola.shift()); ) {
    const pg = await navegador.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: "dark" });
    await pg.goto(SITIO + (id === LLM ? "ai-engineering/leccion/03/" : `ml-deep-learning/leccion/${id}/`), { waitUntil: "load" });
    await pg.addStyleTag({ content: LIVIANO });
    await pg.waitForTimeout(300);
    sale[id] = {};
    for (const escena of await pg.locator("main section.escena").all()) {
      await escena.evaluate((e) => { document.querySelectorAll(".mide").forEach((x) => x.classList.remove("mide")); e.classList.add("mide"); });
      await escena.scrollIntoViewIfNeeded();
      await pg.waitForTimeout(100);
      const pasos = await escena.evaluate((e) => e.querySelector("div[role=group],ol,[role=tablist]")?.querySelectorAll("button").length ?? 0);
      for (let k = 1; k < pasos; k++) {
        const r = await escena.evaluate((e, { k, mide }) => (0, eval)(`(${mide})`)(e, k), { k, mide: mide.toString() });
        if (!r) break;
        sale[id][r.que] = (sale[id][r.que] ?? 0) + 1;
        cuadros.push(r.cuadros);
      }
    }
    await pg.close();
  }
}));
await navegador.close();

const suma = (ids) => {
  const n = (q) => ids.reduce((a, id) => a + (sale[id][q] ?? 0), 0);
  const [salta, mueve, linea, color, texto, nada] = ["salta", "mueve", "linea", "color", "texto", "nada"].map(n);
  return { pasos: salta + mueve + linea + color + texto + nada, salta, mueve, quieto: linea + color + texto + nada, linea, color, texto, nada };
};
cuadros.sort((a, b) => a - b);
const mediana = cuadros[cuadros.length >> 1];
if (mediana < 35) throw new Error(`Solo ${mediana} cuadros por paso: el equipo va muy lento para creerle a la medición`);
const lecciones = Object.fromEntries([...ML, LLM].map((id) => [id, suma([id])]));
writeFileSync(new URL("../datos/movimiento.json", import.meta.url), `${JSON.stringify({ sitio: SITIO, fecha: new Date().toISOString().slice(0, 10), cuadrosPorPaso: mediana, total: suma(ML), lecciones })}\n`);
console.log(`${mediana} cuadros por paso ·`, suma(ML));
