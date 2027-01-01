// Arma la página de la muestra en salida/: un HTML con su estilo, su código y sus datos al lado.
//   node construir.mjs            → página
//   node construir.mjs --python   → además prepara Python para el navegador (una vez; ~21 MB, se carga solo si lo pides)
// Las fórmulas se dibujan aquí, al construir: la página no carga ninguna librería de matemática.
import { build } from "esbuild";
import katex from "katex";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const sitio = join(aqui, "../..");
const salida = join(aqui, "salida");
mkdirSync(salida, { recursive: true });

// ── Fórmulas ──────────────────────────────────────────────────────────────────────────────────────────────
// En el código van como tex`…` (en la línea) o texB`…` (en su propia línea). Cada símbolo con dueño lleva su color y su ficha.
const simbolo = (id, clase, tex) => `\\htmlData{s=${id}}{\\htmlClass{${clase}}{${tex}}}`;
const macros = {
  "\\tasa": simbolo("tasa", "m-tasa", "\\eta"),
  "\\tasam": simbolo("tasam", "m-tasa", "\\eta^{*}"),
  "\\pend": simbolo("grad", "m-pend", "\\nabla J(#1)"),
  "\\pendu": simbolo("grad1", "m-pend", "J'(#1)"),
  "\\curv": simbolo("curv", "m-curv", "\\lambda"),
  "\\Lmax": simbolo("lmax", "m-curv", "L"),
  "\\mumin": simbolo("mumin", "m-curv", "\\mu"),
  "\\kap": simbolo("kappa", "m-curv", "\\kappa"),
  "\\opt": simbolo("opt", "m-opt", "#1^{*}"),
  "\\err": simbolo("err", "m-err", "e_{#1}"),
  "\\fac": simbolo("fac", "m-fac", "#1"),
  "\\R": "\\mathbb{R}",
  "\\E": "\\mathbb{E}",
  "\\T": "^{\\top}",
};
const fuentes = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? fuentes(join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : []));
const dibuja = (tex, bloque) =>
  katex.renderToString(tex, { displayMode: bloque, macros: { ...macros }, trust: true, strict: (codigo) => (codigo === "htmlExtension" ? "ignore" : "error"), throwOnError: true, output: "htmlAndMathml" });

const formulas = { name: "formulas", setup(b) {
  b.onResolve({ filter: /^virtual:formulas$/ }, (a) => ({ path: a.path, namespace: "formulas" }));
  b.onLoad({ filter: /.*/, namespace: "formulas" }, () => {
    const linea = {};
    const bloque = {};
    for (const archivo of fuentes(join(aqui, "src"))) {
      const texto = readFileSync(archivo, "utf8");
      for (const [, tipo, tex] of texto.matchAll(/\b(texB?)`([^`]*)`/g)) {
        if (tex.includes("${")) throw new Error(`Fórmula con variables en ${archivo}: ${tex}`);
        const donde = tipo === "texB" ? bloque : linea;
        try {
          donde[tex] ??= dibuja(tex, tipo === "texB");
        } catch (e) {
          throw new Error(`${archivo}: ${e.message}`);
        }
      }
    }
    console.log(`fórmulas: ${Object.keys(linea).length} en la línea y ${Object.keys(bloque).length} en su propia línea`);
    return { contents: `export const LINEA=${JSON.stringify(linea)};export const BLOQUE=${JSON.stringify(bloque)};`, loader: "js" };
  });
} };

// ── Página ────────────────────────────────────────────────────────────────────────────────────────────────
const r = await build({
  entryPoints: { app: join(aqui, "src/main.tsx") },
  bundle: true, minify: true, format: "esm", target: "es2022", jsx: "automatic", outdir: salida, metafile: true, logLevel: "warning",
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".svg": "dataurl", ".py": "text" }, external: ["./fuentes/*", "./fondo/*"], nodePaths: [join(aqui, "node_modules"), join(sitio, "node_modules")], plugins: [formulas],
});
cpSync(join(aqui, "estatico/index.html"), join(salida, "index.html"));
cpSync(join(aqui, "estatico/capturas"), join(salida, "capturas"), { recursive: true, force: true });
mkdirSync(join(salida, "fondo"), { recursive: true });
for (const f of ["aurora-oscuro.webp", "aurora-claro.webp"]) cpSync(join(sitio, "src/app", f), join(salida, "fondo", f));
// KaTeX: su hoja de estilo y solo las letras woff2
const kat = join(aqui, "node_modules/katex/dist");
mkdirSync(join(salida, "fuentes"), { recursive: true });
for (const f of readdirSync(join(kat, "fonts"))) if (f.endsWith(".woff2")) cpSync(join(kat, "fonts", f), join(salida, "fuentes", f));
const hoja = readFileSync(join(kat, "katex.min.css"), "utf8").replace(/url\(fonts\/([^)]+\.woff2)\) format\("woff2"\)(,url\([^)]*\) format\("[^"]*"\))*/g, 'url(fuentes/$1) format("woff2")');
writeFileSync(join(salida, "katex.css"), hoja);

// ── Python en el navegador ────────────────────────────────────────────────────────────────────────────────
// El visor de páginas no sirve .zip ni .whl, así que viajan como texto (base64) dentro de un JSON.
const NUMPY = { archivo: "numpy-2.6.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl", sha256: "25d2d483a1f15de6" };
if (process.argv.includes("--python")) {
  const py = join(salida, "py");
  mkdirSync(py, { recursive: true });
  const pyo = join(aqui, "node_modules/pyodide");
  for (const f of ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "pyodide-lock.json"]) cpSync(join(pyo, f), join(py, f));
  const guarda = (nombre, datos) => writeFileSync(join(py, nombre), JSON.stringify({ b64: datos.toString("base64") }));
  guarda("stdlib.json", readFileSync(join(pyo, "python_stdlib.zip")));
  const ficha = await (await fetch("https://pypi.org/pypi/numpy/2.6.0/json")).json();
  const rueda = ficha.urls.find((u) => u.filename === NUMPY.archivo);
  const datos = Buffer.from(await (await fetch(rueda.url)).arrayBuffer());
  const huella = createHash("sha256").update(datos).digest("hex");
  if (huella !== rueda.digests.sha256 || !huella.startsWith(NUMPY.sha256)) throw new Error("NumPy no coincide con la huella publicada");
  guarda("numpy.json", datos);
  console.log("python listo en salida/py");
}
const peso = (f) => `${f} ${Math.round(statSync(join(salida, f)).size / 1024)} KB`;
console.log(["app.js", "app.css", "katex.css"].filter((f) => existsSync(join(salida, f))).map(peso).join(" · "));
