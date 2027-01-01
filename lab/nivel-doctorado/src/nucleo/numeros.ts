// Números como se escriben en Academy: 20.640 y 0,277. Una sola función para toda la página.

/** Formato con punto de miles y coma decimal. Sin decimales de más: `dec` es el máximo; `fijos` los mantiene. */
export function num(v: number, dec = 0, fijos = true): string {
  if (!Number.isFinite(v)) return v > 0 ? "∞" : v < 0 ? "−∞" : "sin valor";
  const abs = Math.abs(v);
  let texto = abs.toFixed(dec);
  if (!fijos && dec > 0) texto = texto.replace(/\.?0+$/, "");
  const [entero, decimales] = texto.split(".");
  const miles = entero.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const cero = Number(texto) === 0;
  return `${v < 0 && !cero ? "−" : ""}${miles}${decimales ? `,${decimales}` : ""}`;
}

/** Con cifras significativas: sirve para valores que cambian de tamaño, como el error de una corrida. */
export function sig(v: number, cifras = 3): string {
  if (v === 0) return "0";
  if (!Number.isFinite(v)) return num(v);
  const orden = Math.floor(Math.log10(Math.abs(v)));
  if (orden < -4 || orden > 8) return `${num(v / 10 ** orden, 1)} × 10${superindice(orden)}`;
  return num(v, Math.max(0, cifras - 1 - orden));
}

const ARRIBA: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };

export const superindice = (n: number) => String(n).replace(/./g, (c) => ARRIBA[c] ?? c);

/** La potencia de 10 de un eje logarítmico: 0,01 · 1 · 100 y, más lejos, 10⁴. */
export function potencia(v: number): string {
  const e = Math.round(Math.log10(v));
  return e >= -2 && e <= 3 ? num(v, Math.max(0, -e)) : `10${superindice(e)}`;
}

/** Lo que escribe una persona: acepta 0,277 · 0.277 · 1.000,5 · 1/3. */
export function leerNumero(texto: string): number | null {
  const limpio = texto.trim().replace(/\s/g, "").replace(/−/g, "-");
  if (!limpio) return null;
  const fraccion = limpio.match(/^(-?[\d.,]+)\/([\d.,]+)$/);
  if (fraccion) {
    const a = leerNumero(fraccion[1]);
    const b = leerNumero(fraccion[2]);
    return a !== null && b ? a / b : null;
  }
  let t = limpio;
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t) && !/^-?0\./.test(t)) t = t.replace(/\./g, "");
  const v = Number(t);
  return Number.isFinite(v) ? v : null;
}
