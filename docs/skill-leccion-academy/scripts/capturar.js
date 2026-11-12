// Captura una lección de Academy en PC (tema oscuro) y en celular (tema claro), y avisa de errores y desbordes.
// Uso: NODE_PATH=/tmp/pw/node_modules CHROME=<ruta a chrome> node capturar.js <url de la lección> <carpeta de salida>
// Deja: pagina-pc.jpg, pagina-cel.jpg y una imagen por cada figura o escena (pc-0.jpg, cel-0.jpg…).
const { chromium } = require("playwright");

(async () => {
  const [url, salida = "/tmp/leccion"] = process.argv.slice(2);
  if (!url) throw new Error("Falta la URL de la lección");
  require("fs").mkdirSync(salida, { recursive: true });
  const navegador = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  for (const [nombre, ancho, tema] of [["pc", 1280, "dark"], ["cel", 390, "light"]]) {
    const p = await navegador.newPage({ viewport: { width: ancho, height: 900 }, colorScheme: tema, reducedMotion: "reduce" });
    const errores = [];
    p.on("pageerror", (e) => errores.push(String(e)));
    p.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await p.goto(url, { waitUntil: "networkidle" });
    await p.waitForTimeout(1500);
    let i = 0;
    for (const el of await p.locator("figure.escena, section.escena").all()) {
      await el.scrollIntoViewIfNeeded();
      await p.waitForTimeout(400);
      await el.screenshot({ path: `${salida}/${nombre}-${i++}.jpg`, type: "jpeg", quality: 85 });
    }
    await p.screenshot({ path: `${salida}/pagina-${nombre}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    const anchoDoc = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(`${nombre}: ${i} visuales · errores: ${errores.length} ${errores.slice(0, 3).join(" | ")} · ancho ${anchoDoc} (debe ser ${ancho})`);
  }
  await navegador.close();
})();
