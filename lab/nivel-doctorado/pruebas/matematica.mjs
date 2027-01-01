// Compara el núcleo de la página (TypeScript) con NumPy, que calcula lo mismo por otro camino.
// Uso: node matematica.mjs        → imprime lo que calcula la página, en JSON, para datos/comprobar.py
import { build } from "esbuild";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { tmpdir } from "node:os";

const aqui = dirname(fileURLToPath(import.meta.url));
const salida = join(tmpdir(), `descenso-${process.pid}.mjs`);
await build({ entryPoints: [join(aqui, "../src/nucleo/descenso.ts")], bundle: true, format: "esm", outfile: salida, logLevel: "error" });
const d = await import(pathToFileURL(salida).href);
const r = d.resumir(d.abrir(JSON.parse(readFileSync(join(aqui, "../datos/california.json"), "utf8"))));
const valles = [[0, 0], [1, 0], [1, 1]].map(([s, u]) => {
  const v = d.valle(r, s, u);
  return { mu: v.mu, L: v.L, kappa: v.kappa, etaMejor: v.etaMejor, tasa: v.tasa, e0: v.e0, sobra0: d.sobra(v.H, v.e0), medido: d.pasosHasta(v.H, v.e0, v.etaMejor, 0.01), teoria: d.pasosTeoria(v.tasa, 0.01) };
});
const e0 = d.valle(r, 1, 0).e0;
const a = performance.now();
const sgd = [[0.01, 1], [0.05, 10], [0.1, 10], [0.1, 100]].map(([eta, B]) => {
  const s = d.enjambre(r, e0, eta, B, 200, null, 300, 7);
  const t = d.teoriaSgd(r, e0, eta, B, 200, null);
  return { eta, B, pasos: [5, 20, 60, 200], teoria: [5, 20, 60, 200].map((k) => t[k]), media: [5, 20, 60, 200].map((k) => s.media[k]), piso: d.pisoSgd(r, eta, B) };
});
const ms = performance.now() - a;
console.log(JSON.stringify({ n: r.n, mx: r.mx, my: r.my, vx: r.vx, w: r.w, ecm: r.ecm, lambda: r.lambda, camino: d.camino1(r, 5, 0.05, 10), valles, limites: [1, 10, 100, 1000].map((B) => d.limiteSgd(r, B)), sgd, ms }));
