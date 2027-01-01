// Escalas y marcas de los ejes. Todo en píxeles reales: un número se lee igual en el celular y en el computador.

export type Escala = { (v: number): number; inversa: (px: number) => number; de: number; a: number; log: boolean };

export function escala(de: number, a: number, pxDe: number, pxA: number, log = false): Escala {
  const f = log ? Math.log10 : (v: number) => v;
  const g = log ? (v: number) => 10 ** v : (v: number) => v;
  const d = f(de);
  const razon = (pxA - pxDe) / (f(a) - d);
  const s = ((v: number) => pxDe + (f(log ? Math.max(v, 1e-300) : v) - d) * razon) as Escala;
  s.inversa = (px) => g(d + (px - pxDe) / razon);
  s.de = de;
  s.a = a;
  s.log = log;
  return s;
}

/** Marcas en números redondos (1, 2 o 5 por una potencia de 10), las que quepan. */
export function marcas(de: number, a: number, cuantas: number): number[] {
  const bruto = Math.abs(a - de) / Math.max(1, cuantas);
  const base = 10 ** Math.floor(Math.log10(bruto));
  const paso = [1, 2, 5, 10].map((m) => m * base).find((p) => p >= bruto * 0.999) ?? 10 * base;
  const lista: number[] = [];
  for (let k = Math.ceil(Math.min(de, a) / paso - 1e-9); k * paso <= Math.max(de, a) + paso * 1e-9; k++) lista.push(Number((k * paso).toPrecision(12)));
  return lista;
}

/** Potencias de 10, con saltos parejos si no caben todas. */
export function marcasLog(de: number, a: number, cuantas: number): number[] {
  const d = Math.ceil(Math.log10(de) - 1e-9);
  const h = Math.floor(Math.log10(a) + 1e-9);
  const salto = Math.max(1, Math.ceil((h - d + 1) / Math.max(2, cuantas)));
  const lista: number[] = [];
  for (let e = h; e >= d; e -= salto) lista.unshift(10 ** e);
  return lista;
}

/** Una línea como trazo de SVG; corta donde el dato no existe en vez de inventar un tramo. */
export function trazo(puntos: Array<[number, number] | null>): string {
  let d = "";
  let arriba = true;
  for (const p of puntos) {
    if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) {
      arriba = true;
      continue;
    }
    d += `${arriba ? "M" : "L"}${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
    arriba = false;
  }
  return d;
}

export const acota = (v: number, de: number, a: number) => Math.min(a, Math.max(de, v));
export const mezcla = (a: number, b: number, u: number) => a + (b - a) * u;
/** Entra y sale suave: la misma curva en todas las figuras. */
export const suave = (u: number) => {
  const x = acota(u, 0, 1);
  return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
};
/** El avance de una fase que ocupa [de, a] dentro de un paso. */
export const fase = (u: number, de: number, a: number) => suave((u - de) / (a - de));
