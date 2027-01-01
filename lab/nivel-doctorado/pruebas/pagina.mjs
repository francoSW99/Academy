// Prueba la página ya construida en un navegador de verdad: que nada se salga en ninguna pantalla y que cada pieza responda.
//   node pruebas/pagina.mjs             → pantallas y piezas (unos 20 s)
//   node pruebas/pagina.mjs --python    → además corre Python dentro de la página (hay que construir antes con --python)
// Necesita Playwright con Chromium: npm i --no-save playwright && npx playwright install chromium
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import { availableParallelism } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const raiz = join(dirname(fileURLToPath(import.meta.url)), "../salida");
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".wasm": "application/wasm", ".webp": "image/webp", ".woff2": "font/woff2" };
const servidor = http.createServer((q, s) => {
  const f = join(raiz, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  if (!existsSync(f)) return s.writeHead(404).end();
  s.writeHead(200, { "content-type": TIPOS[extname(f)] ?? "application/octet-stream" }).end(readFileSync(f));
});
await new Promise((listo) => servidor.listen(0, "127.0.0.1", listo));
const url = (vista) => `http://127.0.0.1:${servidor.address().port}/index.html#${vista}`;
const navegador = await chromium.launch();
const fallas = [];
let bien = 0;

/** Abre una vista en su propia ventana, corre la prueba y suma como falla cualquier error de la consola. */
const prueba = (nombre, vista, opciones, hace) => async () => {
  const ctx = await navegador.newContext({ viewport: { width: 1360, height: 900 }, reducedMotion: "reduce", colorScheme: "dark", ...opciones });
  const pg = await ctx.newPage();
  const errores = [];
  pg.on("pageerror", (e) => errores.push(e.message));
  pg.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  try {
    await pg.goto(url(vista), { waitUntil: "networkidle" });
    await pg.evaluate(() => document.fonts.ready);
    await hace(pg);
    assert.deepEqual(errores, []);
    bien++;
  } catch (e) {
    fallas.push(`${nombre}: ${String(e.message).split("\n").slice(0, 6).join(" ")}`);
  }
  await ctx.close();
};
/** Una ventana por núcleo: con todas a la vez, el equipo se ahoga y fallan pruebas que están bien. */
const corre = async (lista) => {
  const cola = [...lista];
  await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
    while (cola.length) await cola.shift()();
  }));
};

// ── Pantallas: de un celular chico a un monitor grande, las tres vistas y los dos temas ────────────────────────
const mide = () => {
  const ancho = innerWidth;
  const clase = (e) => `${e.tagName}.${String(e.className.baseVal ?? e.className).slice(0, 30)}`;
  const recortado = (e) => {
    for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) if (getComputedStyle(p).overflowX !== "visible") return p.getBoundingClientRect().right <= ancho + 0.5;
    return false;
  };
  const salen = [];
  const cortan = [];
  const chicas = [];
  const fuera = [];
  for (const e of document.querySelectorAll("body *")) {
    if ((e.closest("svg") && e.tagName !== "text" && e.tagName !== "svg") || e.closest(".oculto-visual, .apila thead, .katex-mathml, details:not([open]) > :not(summary)")) continue;
    const c = e.getBoundingClientRect();
    if (!c.width) continue;
    if (c.right > ancho + 1 && !recortado(e)) salen.push(clase(e));
    if (e.scrollWidth > e.clientWidth + 1 && /auto|scroll|hidden|clip/.test(getComputedStyle(e).overflowX) && !e.matches("pre, textarea, input, .codigo-lineas")) cortan.push(`${clase(e)} +${e.scrollWidth - e.clientWidth}`);
    const propio = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (propio && !e.closest(".katex") && parseFloat(getComputedStyle(e).fontSize) < 13) chicas.push(clase(e));
    if (e.tagName === "text") {
      const g = e.closest(".grafico").getBoundingClientRect();
      if (c.left < g.left - 2 || c.right > g.right + 12) fuera.push(e.textContent);
    }
  }
  return { seSalen: salen.slice(0, 4), seCortan: cortan.slice(0, 4), letrasChicas: chicas.slice(0, 4), rotulosFuera: fuera.slice(0, 4), deLado: document.documentElement.scrollWidth - ancho };
};
const limpio = { seSalen: [], seCortan: [], letrasChicas: [], rotulosFuera: [], deLado: 0 };
const pantallas = [320, 360, 390, 700, 1024, 1360, 1920].flatMap((ancho, i) => ["plan", "leccion", "fondo", "app"].map((vista, j) => {
  const colorScheme = (i + j) % 2 ? "light" : "dark";
  return prueba(`${vista} a ${ancho} px`, vista, { viewport: { width: ancho, height: 900 }, colorScheme }, async (pg) => assert.equal(JSON.stringify(await pg.evaluate(mide)), JSON.stringify(limpio)));
}));

// ── Piezas ──────────────────────────────────────────────────────────────────────────────────────────────────
const dice = (pg, donde, texto) => pg.locator(donde, { hasText: texto }).first().waitFor({ timeout: 4000 });
const toca = (pg, nombre, exact = true) => pg.getByRole("button", { name: nombre, exact }).first().click();
const responde = async (pg, id, valor, texto) => {
  await pg.locator(`#${id}`).fill(valor);
  await pg.locator(`form:has(#${id}) button`).click();
  await dice(pg, `form:has(#${id}) .aviso`, texto);
};
const piezas = [
  prueba("el reloj corre, se pausa y se arrastra", "figura-1", { reducedMotion: "no-preference" }, async (pg) => {
    const fig = pg.locator("#figura-1");
    const t = async () => Number(await fig.locator(".transporte .rango").inputValue());
    await fig.locator(".transporte").scrollIntoViewIfNeeded();
    await pg.waitForTimeout(900);
    const a = await t();
    await pg.waitForTimeout(700);
    assert.ok((await t()) !== a, "el reloj no avanza");
    await fig.getByRole("button", { name: "Pausar la animación" }).click();
    const c = await t();
    await pg.waitForTimeout(400);
    assert.equal(await t(), c, "no se detiene");
    await fig.getByRole("button", { name: "Paso siguiente" }).click();
    assert.ok(Math.abs((await t()) - Math.floor(c) - 1) < 0.02, "no va al paso siguiente");
  }),
  prueba("con movimiento reducido queda quieto en el resultado", "figura-1", {}, async (pg) => {
    await dice(pg, "#figura-1 output", "paso 9 de 9");
    await pg.waitForTimeout(500);
    await dice(pg, "#figura-1 output", "paso 9 de 9");
  }),
  prueba("la pregunta explica el acierto y cada error", "paso", {}, async (pg) => {
    for (const [op, texto] of [["En 73,1", "sumaste el paso"], ["En −71", "Te saltaste la η"], ["En 46,9", "Correcto."]]) {
      await toca(pg, op);
      await dice(pg, "#paso .aviso", texto);
    }
  }),
  prueba("los problemas reconocen los errores típicos", "problemas", {}, async (pg) => {
    await responde(pg, "p1a", "0,083", "Eso es 1/λ");
    await responde(pg, "p1a", "hola", "Escribe un número");
    await responde(pg, "p1a", "1/6", "Correcto.");
    await responde(pg, "p1b", "2", "todavía queda el 4");
    await responde(pg, "p1b", "3", "Correcto.");
    await responde(pg, "p2a", "0.2", "Correcto.");
    await responde(pg, "p2b", "20,6", "redondea hacia arriba");
    await responde(pg, "p2b", "21", "Correcto.");
  }),
  prueba("la demostración se ordena línea por línea", "problemas", {}, async (pg) => {
    const quedan = pg.locator("#problemas .problema").nth(2).locator(".opcion");
    await quedan.nth(0).click();
    await dice(pg, "#problemas .aviso", "Esa va después.");
    for (const i of [1, 2, 0, 1, 0]) await quedan.nth(i).click();
    await dice(pg, "#problemas .aviso", "Demostración completa");
  }),
  prueba("la auditoría distingue la línea culpable", "laboratorio", {}, async (pg) => {
    const linea = pg.locator("#laboratorio .codigo-lineas > button");
    await linea.nth(4).click();
    await dice(pg, "#laboratorio .aviso", "No es el paso 5.");
    await linea.nth(7).click();
    await dice(pg, "#laboratorio .aviso", "Ese es.");
  }),
  prueba("la demostración avanza sin taparse y termina", "teorema-1", {}, async (pg) => {
    const demo = pg.locator(".demo").first();
    await demo.scrollIntoViewIfNeeded();
    for (let k = 2; k <= 5; k++) {
      await demo.locator(".boton-luz").click();
      await pg.waitForTimeout(120);
      assert.equal(await pg.locator(".ficha").count(), 0, `una ficha tapa el paso ${k}`);
    }
    await dice(pg, ".demo", "Queda demostrado.");
  }),
  prueba("un símbolo abre su ficha con el cursor", "paso", {}, async (pg) => {
    // La página se acomoda cuando cargan las letras, y moverla cierra la ficha: se sigue moviendo el cursor, como lo haría una persona.
    const c = await pg.locator("#ec-1 [data-s]").first().boundingBox();
    for (let i = 0; i < 20 && !(await pg.locator(".ficha").count()); i++) {
      const s = (await pg.locator("#ec-1 [data-s]").first().boundingBox()) ?? c;
      await pg.mouse.move(s.x + s.width / 2 + (i % 2), s.y + s.height / 2);
      await pg.waitForTimeout(80);
    }
    await dice(pg, ".ficha", "Tasa");
    await pg.mouse.move(5, 400);
    await pg.locator(".ficha").waitFor({ state: "detached" });
  }),
  prueba("un símbolo abre su ficha con el dedo", "paso", { viewport: { width: 390, height: 844 }, hasTouch: true }, async (pg) => {
    await pg.locator("#ec-1 [data-s]").first().tap();
    await dice(pg, ".ficha", "Tasa");
  }),
  prueba("el gráfico se lee con el teclado", "figura-3", {}, async (pg) => {
    const g = pg.locator("#figura-3 svg[tabindex='0']").first();
    await g.focus();
    await pg.keyboard.press("ArrowRight");
    await dice(pg, "#figura-3 .lectura-cruz", "Paso 1");
    await pg.keyboard.press("Escape");
    await pg.locator("#figura-3 .lectura-cruz").waitFor({ state: "detached" });
  }),
  prueba("cada profundidad muestra lo suyo y deja la puerta", "fondo", {}, async (pg) => {
    const cuenta = async () => [await pg.locator(".demo").count(), await pg.locator(".capa-cerrada").count()];
    assert.deepEqual(await cuenta(), [3, 0]);
    await toca(pg, "Ingeniería");
    assert.deepEqual(await cuenta(), [0, 5]);
    await toca(pg, "Esencial");
    assert.deepEqual(await cuenta(), [0, 8]);
    await pg.locator(".capa-cerrada", { hasText: /^Teorema 1/ }).click();
    assert.deepEqual(await cuenta(), [1, 7]);
  }),
  prueba("el menú lateral marca lo que se ve", "fondo", {}, async (pg) => {
    for (const id of ["ruido", "problemas", "referencias"]) {
      await pg.evaluate((i) => scrollTo(0, document.getElementById(i).getBoundingClientRect().top + scrollY - 200), id);
      await pg.locator(`.indice a[href="#${id}"][aria-current="true"]`).waitFor({ timeout: 3000 });
    }
  }),
  prueba("en el celular, el índice se abre, lleva y se cierra", "plan", { viewport: { width: 390, height: 844 }, hasTouch: true }, async (pg) => {
    const boton = pg.getByRole("button", { name: "Índice del plan" });
    const indice = pg.locator("#indice");
    // Por coordenada, como un dedo: la función tap() mueve la página antes de tocar un botón que va fijo arriba.
    const dedo = async (l) => {
      const c = await l.boundingBox();
      await pg.touchscreen.tap(c.x + c.width / 2, c.y + c.height / 2);
    };
    assert.equal(await indice.isVisible(), false);
    await dedo(boton);
    await dedo(indice.getByRole("link", { name: /Lo que decides tú/ }));
    await indice.waitFor({ state: "hidden" });
    await pg.waitForFunction(() => Math.abs(document.getElementById("decisiones").getBoundingClientRect().top - 84) < 8, null, { timeout: 3000 });
    await dedo(boton);
    await indice.locator("[aria-current]", { hasText: "Lo que decides tú" }).waitFor({ timeout: 3000 });
    await pg.keyboard.press("Escape");
    await indice.waitFor({ state: "hidden" });
    assert.equal(await boton.evaluate((b) => b === document.activeElement), true);
  }),
  prueba("el mapa cuenta los temas", "trabajo", {}, async (pg) => {
    const n = JSON.parse(readFileSync(join(raiz, "../datos/cobertura.json"), "utf8")).numeros;
    for (const [vista, cuantos] of [["Ya publicado", n.listos], ["Tu temario", n.c], ["Con el plan", n.temas]]) {
      await toca(pg, vista);
      await dice(pg, ".mapa-total", `${cuantos} de ${n.temas}`);
    }
    await pg.locator(".mapa-area").first().click();
    assert.ok((await pg.locator(".mapa-temas li").count()) > 3);
  }),
  prueba("los otros dos cursos muestran su mapa", "otros-cursos", {}, async (pg) => {
    for (const [curso, archivo] of [["AI Engineering", "cobertura-ai"], ["Data Science", "cobertura-ds"]]) {
      const n = JSON.parse(readFileSync(new URL(`../datos/${archivo}.json`, import.meta.url))).numeros;
      await toca(pg, curso);
      await dice(pg, "#otros-cursos .mapa-total", `${n.c} de ${n.temas}`);
      const areas = pg.locator("#otros-cursos .mapa-area");
      for (let i = 0; i < (await areas.count()); i++) await areas.nth(i).click();
      await pg.locator("#otros-cursos").getByRole("button", { name: "Con el plan" }).click();
      assert.doesNotMatch(await pg.locator("#otros-cursos").innerText(), /undefined/);
    }
  }),
  prueba("el Inicio nuevo cambia de datos y cuenta los pasos", "app", {}, async (pg) => {
    const pasos = async () => parseInt(await pg.locator(".inicio-dice b").innerText());
    const crudo = await pasos();
    await toca(pg, "Estandarizados");
    assert.ok((await pasos()) < crudo / 5, `${crudo} → ${await pasos()}`);
  }),
  prueba("el buscador encuentra sin tildes y avisa si no hay nada", "buscar", {}, async (pg) => {
    await pg.locator("#busca").fill("atencion");
    await dice(pg, "#buscar li", "Atención y Transformer");
    await pg.locator("#busca").fill("zzz");
    await dice(pg, ".buscador-total", "Nada con ese nombre");
  }),
  prueba("cada lección muestra su plan y su figura", "lecciones", {}, async (pg) => {
    const { fichas, figuras } = JSON.parse(readFileSync(join(raiz, "../datos/lecciones.json"), "utf8"));
    assert.equal(await pg.locator(".elige button").count(), fichas.length);
    for (const [i, f] of fichas.entries()) {
      await pg.locator(".elige button").nth(i).click();
      await dice(pg, ".leccion-cabeza h3", f.t);
      await dice(pg, ".leccion-figura .panel-titulo", figuras[f.id].titulo);
      assert.equal(await pg.locator(".leccion-filas a").count(), f.rehace.length);
      assert.equal(JSON.stringify(await pg.evaluate(mide)), JSON.stringify(limpio), f.id);
    }
  }),
  prueba("en el celular, elegir una lección baja hasta su plan", "lecciones", { viewport: { width: 390, height: 844 }, hasTouch: true }, async (pg) => {
    await pg.locator(".elige button").first().tap();
    await pg.waitForFunction(() => Math.abs(document.querySelector(".leccion-ficha").getBoundingClientRect().top - 84) < 8, null, { timeout: 3000 });
    await toca(pg, "Lección siguiente");
    await dice(pg, ".leccion-cabeza h3", "ML engineer o data scientist");
  }),
  prueba("la memoria de la GPU alcanza para 8 y no para 9", "cursos", {}, async (pg) => {
    const pon = (v) => pg.locator("#charlas").evaluate((e, x) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(e, x);
      e.dispatchEvent(new Event("input", { bubbles: true }));
    }, v);
    for (const [n, texto] of [["8", "Caben todas."], ["9", "No caben todas."], ["1", "Caben todas."]]) {
      await pon(n);
      await dice(pg, "#cursos .regimen", new RegExp(`^${texto}$`));
    }
  }),
  prueba("el experimento A/B muestra sus cuatro casos", "cursos", {}, async (pg) => {
    for (const [caso, texto] of [["Sube 2 puntos", "3.841 personas por grupo."], ["Sube 1 punto", "14.751 personas por grupo."], ["Sube medio punto", "30.000 no alcanzan."], ["No sube nada", "Mirar siempre inventa mejoras."]]) {
      await toca(pg, caso);
      await dice(pg, "#cursos .regimen", texto);
    }
  }),
  prueba("tu día espacia lo que aciertas y trae mañana lo que fallas", "la-app", {}, async (pg) => {
    for (const [op, texto, sigue] of [["Bajo la η", "Vuelve en 16 días", "Siguiente"], ["Sesgo alto: le falta flexibilidad", "Vuelve a salir mañana", "Siguiente"], ["Uno normal, con varianza fija", "Vuelve en 3 días", "Terminar"]]) {
      await toca(pg, op);
      await dice(pg, "#la-app .aviso", texto);
      await toca(pg, sigue);
    }
    await dice(pg, "#la-app .dia-pasos", "Mañana vuelve la que fallaste.");
  }),
  ...["plan", "leccion", "fondo", "app"].flatMap((vista) => ["dark", "light"].map((colorScheme) => prueba(`accesibilidad: ${vista}, ${colorScheme === "dark" ? "oscuro" : "claro"}`, vista, { colorScheme, viewport: { width: 390, height: 844 } }, async (pg) => {
    await pg.evaluate(readFileSync(join(raiz, "../node_modules/axe-core/axe.min.js"), "utf8"));
    const r = await pg.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }));
    assert.equal(r.violations.map((v) => `${v.id} ×${v.nodes.length}: ${v.nodes[0].html.slice(0, 90)}`).join(" | "), "");
  }))),
  // La clase va pantalla por pantalla: todas caben, sin errores, sin fallas de accesibilidad y con 30 palabras o menos por texto.
  ...[320, 390, 1024, 1360].map((ancho, k) => prueba(`la clase entera a ${ancho} px`, "leccion", { viewport: { width: ancho, height: 900 }, colorScheme: k % 2 ? "light" : "dark" }, async (pg) => {
    await pg.evaluate(readFileSync(join(raiz, "../node_modules/axe-core/axe.min.js"), "utf8"));
    for (let i = 1; i <= 11; i++) {
      await pg.locator(".clase-avance", { hasText: `${i} de 11` }).waitFor({ timeout: 4000 });
      assert.equal(JSON.stringify(await pg.evaluate(mide)), JSON.stringify(limpio), `pantalla ${i}`);
      const largos = await pg.evaluate(() => [...document.querySelectorAll(".clase p, .clase dd")].map((e) => { const c = e.cloneNode(true); c.querySelectorAll(".katex").forEach((x) => x.remove()); return c.textContent.trim().split(/\s+/); }).filter((p) => p.length > 30).map((p) => p.join(" ")));
      assert.deepEqual(largos, [], `pantalla ${i}: textos largos`);
      if (ancho === 390 || ancho === 1024) {
        const r = await pg.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }));
        assert.equal(r.violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 90)}`).join(" | "), "", `pantalla ${i}`);
      }
      if (i < 11) await toca(pg, "Siguiente");
    }
  })),
  prueba("la clase responde: regla, demostración, teorema y partidas", "leccion", {}, async (pg) => {
    const va = async (n) => { for (let i = 0; i < n; i++) await toca(pg, "Siguiente"); };
    await va(3);
    await toca(pg, "Dar un paso");
    await dice(pg, ".cuenta-viva", "18,3");
    await va(1);
    for (let i = 0; i < 3; i++) await toca(pg, "Línea siguiente");
    await dice(pg, ".derivacion", "progresión geométrica");
    await va(1);
    for (const [v, texto] of [["0.1", "Converge sin oscilar."], ["0.2", "Converge oscilando."], ["0.28", "Diverge."]]) {
      await pg.getByRole("slider", { name: "η" }).fill(v);
      await dice(pg, ".clase .aviso", texto);
    }
    await va(1);
    await toca(pg, "κ = 100");
    await dice(pg, ".cuenta-viva", "231 pasos");
    await va(2);
    await toca(pg, "w₀ = 0,5");
    await dice(pg, ".clase .aviso", "mínimo local");
    await toca(pg, "w₀ = −0,2");
    await dice(pg, ".clase .aviso", "mínimo global");
    await pg.reload({ waitUntil: "networkidle" });
    await dice(pg, ".clase-avance", "9 de 11");
  }),
  prueba("cada vista tiene su propio título", "plan", {}, async (pg) => {
    assert.equal(await pg.title(), "Plan para mejorar Academy");
    await toca(pg, "Lección de muestra");
    await pg.locator("#clase").waitFor({ timeout: 4000 });
    assert.match(await pg.title(), /^Descenso de gradiente/);
  }),
  prueba("lo que respondes sigue ahí al recargar y al cambiar de vista", "laboratorio", {}, async (pg) => {
    await pg.locator("#p1a").fill("0,2");
    await pg.reload({ waitUntil: "networkidle" });
    assert.equal(await pg.locator("#p1a").inputValue(), "0,2");
    await toca(pg, "El plan");
    await pg.locator("#respaldo").waitFor({ timeout: 4000 });
    await pg.evaluate(() => (location.hash = "problemas"));
    assert.equal(await pg.locator("#p1a").inputValue(), "0,2");
  }),
  prueba("el tema se cambia y se recuerda", "plan", {}, async (pg) => {
    await toca(pg, "Cambiar a claro");
    await pg.reload({ waitUntil: "networkidle" });
    assert.equal(await pg.evaluate(() => document.documentElement.dataset.tema), "claro");
  }),
  prueba("todos los enlaces internos llegan", "plan", {}, async (pg) => {
    const enlaces = () => pg.evaluate(() => [...document.querySelectorAll("a[href^='#']")].map((a) => a.getAttribute("href").slice(1)));
    const todos = new Set(await enlaces());
    await pg.evaluate(() => (location.hash = "fondo"));
    await pg.locator("#referencias").waitFor({ timeout: 4000 });
    for (const h of await enlaces()) todos.add(h);
    for (const h of todos) {
      await pg.evaluate((v) => (location.hash = v), h);
      if (h !== "plan" && h !== "leccion" && h !== "fondo") await pg.locator(`[id="${h}"]`).waitFor({ timeout: 2000 });
    }
  }),
];
await corre([...pantallas, ...piezas]);

// ── Python dentro de la página ──────────────────────────────────────────────────────────────────────────────
if (process.argv.includes("--python"))
  await corre([prueba("el algoritmo corre de verdad en la página", "laboratorio", {}, async (pg) => {
    const guardadas = JSON.parse(readFileSync(join(raiz, "../datos/salidas.json"), "utf8")).corridas;
    for (const [eta, pasa] of [[0.05, "Baja sin rebotar"], [0.2, "Zigzaguea y llega"], [0.3, "Se aleja"]]) {
      await pg.getByRole("textbox", { name: "Tasa de aprendizaje η" }).fill(String(eta));
      await toca(pg, pasa);
      await toca(pg, "Correr");
      await pg.locator(".salida small", { hasText: "Corrió en" }).waitFor({ timeout: 90000 });
      const sale = (await pg.locator("#laboratorio .salida").first().innerText()).split("\n")[0];
      assert.equal(sale, guardadas.find((c) => c.junta === "mean" && c.eta === eta && c.pasos === 10).salida);
      await dice(pg, "#laboratorio .aviso", "Acertaste.");
    }
  })]);

await navegador.close();
servidor.close();
console.log(`${bien} de ${bien + fallas.length} pruebas de la página`);
for (const f of fallas) console.error(`MAL  ${f}`);
process.exit(fallas.length ? 1 : 0);
