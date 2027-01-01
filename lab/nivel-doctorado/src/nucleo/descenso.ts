// Toda la matemática de la lección, sin nada visual: así se prueba contra NumPy (pruebas/).
// Modelo: precio = b + w · ingreso. El error J es el error cuadrático medio, en (miles de USD)².

export type Distritos = { n: number; x: Float64Array; y: Float64Array };

/** Abre los distritos empaquetados por datos/preparar.py: 5 bytes por fila, sin perder decimales. */
export function abrir({ filas, b64 }: { filas: number; b64: string }): Distritos {
  const crudo = atob(b64);
  const x = new Float64Array(filas);
  const y = new Float64Array(filas);
  for (let i = 0; i < filas; i++) {
    let v = 0;
    for (let k = 0; k < 5; k++) v = v * 256 + crudo.charCodeAt(5 * i + k);
    x[i] = Math.floor(v / 524288) / 10000;
    y[i] = (v % 524288) / 1000;
  }
  return { n: filas, x, y };
}

export type Resumen = {
  n: number;
  /** Ingreso promedio (decenas de miles de USD) y precio promedio (miles de USD). */
  mx: number;
  my: number;
  /** Varianza del ingreso. */
  vx: number;
  /** El mejor peso y el error que queda con él. */
  w: number;
  ecm: number;
  /** Curvatura del error en w: λ = 2 · varianza del ingreso. */
  lambda: number;
  /** Momentos de x̃ = ingreso − promedio, y de r = residuo en el óptimo: los usa la teoría del SGD. */
  mom: number[];
  rx: number[];
  r2x: number[];
  /** x̃ y r por distrito. */
  xc: Float64Array;
  r: Float64Array;
};

export function resumir({ n, x, y }: Distritos): Resumen {
  let sx = 0;
  let sy = 0;
  for (let i = 0; i < n; i++) {
    sx += x[i];
    sy += y[i];
  }
  const mx = sx / n;
  const my = sy / n;
  let vx = 0;
  let cxy = 0;
  for (let i = 0; i < n; i++) {
    vx += (x[i] - mx) ** 2;
    cxy += (x[i] - mx) * (y[i] - my);
  }
  vx /= n;
  cxy /= n;
  const w = cxy / vx;
  const xc = new Float64Array(n);
  const r = new Float64Array(n);
  const mom = [0, 0, 0, 0, 0];
  const rx = [0, 0, 0, 0];
  const r2x = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const a = x[i] - mx;
    const e = y[i] - my - w * a;
    xc[i] = a;
    r[i] = e;
    let p = 1;
    for (let k = 0; k < 5; k++) {
      mom[k] += p;
      if (k < 4) rx[k] += e * p;
      if (k < 3) r2x[k] += e * e * p;
      p *= a;
    }
  }
  const media = (v: number) => v / n;
  return { n, mx, my, vx, w, ecm: r2x[0] / n, lambda: 2 * vx, mom: mom.map(media), rx: rx.map(media), r2x: r2x.map(media), xc, r };
}

// ───────────────────────── Un solo peso ─────────────────────────

/** El error J(w) con b en su mejor valor. */
export const error1 = (s: Resumen, w: number) => s.ecm + s.vx * (w - s.w) ** 2;
/** Su pendiente J′(w) = λ (w − w*). */
export const pendiente1 = (s: Resumen, w: number) => s.lambda * (w - s.w);

/** El camino del descenso: w₀, w₁, … con la ecuación (1). */
export function camino1(s: Resumen, w0: number, eta: number, pasos: number): number[] {
  const c = [w0];
  for (let t = 0; t < pasos; t++) c.push(c[t] - eta * pendiente1(s, c[t]));
  return c;
}

// ───────────────────────── Dos pesos: el valle ─────────────────────────

export type Mat = [number, number, number]; // simétrica 2×2: [a, c, d] = [[a, c], [c, d]]
export type Par = [number, number];

export type Valle = {
  H: Mat;
  /** Distancia de la recta de partida al mínimo, en estos pesos. */
  e0: Par;
  mu: number;
  L: number;
  /** Direcciones propias: la plana (μ) y la empinada (L). */
  qMu: Par;
  qL: Par;
  kappa: number;
  etaMejor: number;
  tasa: number;
};

/**
 * El mismo modelo, escrito con el ingreso corrido `s` veces su promedio y dividido por su desviación elevada a `u`.
 * s = 0, u = 0: tal cual · s = 1, u = 0: centrado · s = 1, u = 1: estandarizado. Entre medio, el valle cambia de forma sin saltos.
 */
export function valle(r: Resumen, s: number, u: number, partida: { w: number; precio: number } = { w: 5, precio: 100 }): Valle {
  const k = Math.sqrt(r.vx) ** u;
  const m = (1 - s) * r.mx;
  const H: Mat = [2, (2 * m) / k, (2 * (r.vx + m * m)) / (k * k)];
  const e0: Par = [partida.precio - partida.w * m - (r.my - r.w * m), (partida.w - r.w) * k];
  const medio = (H[0] + H[2]) / 2;
  const radio = Math.hypot((H[0] - H[2]) / 2, H[1]);
  const mu = medio - radio;
  const L = medio + radio;
  // Con κ = 1 cualquier par de ejes sirve: se deja el de los pesos.
  const ang = radio < 1e-12 ? Math.PI / 2 : 0.5 * Math.atan2(2 * H[1], H[0] - H[2]);
  const qL: Par = [Math.cos(ang), Math.sin(ang)];
  const qMu: Par = [-Math.sin(ang), Math.cos(ang)];
  const kappa = L / mu;
  return { H, e0, mu, L, qMu, qL, kappa, etaMejor: 2 / (mu + L), tasa: (kappa - 1) / (kappa + 1) };
}

export const porMat = (H: Mat, e: Par): Par => [H[0] * e[0] + H[1] * e[1], H[1] * e[0] + H[2] * e[1]];
/** Lo que sobra de error: J(θ) − J(θ*) = ½ eᵀ H e. */
export const sobra = (H: Mat, e: Par) => 0.5 * (H[0] * e[0] * e[0] + 2 * H[1] * e[0] * e[1] + H[2] * e[1] * e[1]);

export function camino2(H: Mat, e0: Par, eta: number, pasos: number): Par[] {
  const c: Par[] = [e0];
  for (let t = 0; t < pasos; t++) {
    const g = porMat(H, c[t]);
    c.push([c[t][0] - eta * g[0], c[t][1] - eta * g[1]]);
  }
  return c;
}

/** Pasos hasta que la distancia al mínimo baja a la fracción pedida, contados de verdad. */
export function pasosHasta(H: Mat, e0: Par, eta: number, fraccion: number, tope = 100000): number {
  const meta = fraccion * Math.hypot(...e0);
  let e = e0;
  for (let t = 0; t <= tope; t++) {
    if (Math.hypot(...e) <= meta) return t;
    const g = porMat(H, e);
    e = [e[0] - eta * g[0], e[1] - eta * g[1]];
  }
  return Infinity;
}

/** Los que promete el teorema: el menor t con ρᵗ ≤ fracción. */
export const pasosTeoria = (rho: number, fraccion: number) => (rho >= 1 ? Infinity : rho < 1e-12 ? 1 : Math.ceil(Math.log(fraccion) / Math.log(rho) - 1e-9));

// ───────────────────────── Lotes: el ruido ─────────────────────────

/** Generador con semilla (mulberry32): la misma semilla da siempre la misma corrida. */
export function azar(semilla: number) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** La tasa en el paso t: fija, o con el calendario η / (1 + t / τ). */
export const tasaEn = (eta: number, t: number, tau: number | null) => (tau === null ? eta : eta / (1 + t / tau));

/** El producto E[h S h] con h = 2 φφᵀ y φ = (1, x̃): solo hacen falta los momentos de x̃. */
function hSh(r: Resumen, S: Mat): Mat {
  const m = r.mom;
  const q = (k: number) => 4 * (S[0] * m[k] + 2 * S[1] * m[k + 1] + S[2] * m[k + 2]);
  return [q(0), q(1), q(2)];
}

/** Un paso del segundo momento S = E[e eᵀ] con lotes de B elegidos con reposición. Es exacto en mínimos cuadrados. */
function pasoMomento(r: Resumen, S: Mat, m: Par, eta: number, B: number, ruido: boolean): Mat {
  const h2 = r.lambda; // H = diag(2, λ) con el ingreso centrado
  const HSH: Mat = [4 * S[0], 2 * h2 * S[1], h2 * h2 * S[2]];
  const M = hSh(r, S);
  const inv = 1 / B;
  const sal: Mat = [0, 0, 0];
  const lin: Mat = [4 * S[0], (2 + h2) * S[1], 2 * h2 * S[2]];
  for (let k = 0; k < 3; k++) {
    let v = S[k] - eta * lin[k] + eta * eta * ((M[k] - HSH[k]) * inv + HSH[k]);
    if (ruido) v += eta * eta * inv * (4 * r.r2x[k] - 8 * (r.rx[k] * m[0] + r.rx[k + 1] * m[1]));
    sal[k] = v;
  }
  return sal;
}

/** Lo que sobra de error, en promedio sobre todos los sorteos posibles, paso a paso. */
export function teoriaSgd(r: Resumen, e0: Par, eta: number, B: number, pasos: number, tau: number | null): Float64Array {
  let S: Mat = [e0[0] * e0[0], e0[0] * e0[1], e0[1] * e0[1]];
  let m: Par = [...e0];
  const sal = new Float64Array(pasos + 1);
  for (let t = 0; t <= pasos; t++) {
    sal[t] = S[0] + r.vx * S[2];
    const et = tasaEn(eta, t, tau);
    S = pasoMomento(r, S, m, et, B, true);
    m = [m[0] * (1 - 2 * et), m[1] * (1 - r.lambda * et)];
  }
  return sal;
}

/** La η más grande con la que E‖e‖² no crece, para lotes de B. */
export function limiteSgd(r: Resumen, B: number): number {
  const crece = (eta: number) => {
    let S: Mat = [1, 0, 1];
    let razon = 1;
    for (let i = 0; i < 400; i++) {
      const N = pasoMomento(r, S, [0, 0], eta, B, false);
      const tr = N[0] + N[2];
      razon = tr / (S[0] + S[2]);
      S = [N[0] / tr, N[1] / tr, N[2] / tr];
    }
    return razon >= 1;
  };
  let de = 0;
  let a = 0.5;
  for (let i = 0; i < 40; i++) {
    const medio = (de + a) / 2;
    if (crece(medio)) a = medio;
    else de = medio;
  }
  return de;
}

/** El piso con η fija: a dónde llega la teoría cuando pasa mucho tiempo. */
export function pisoSgd(r: Resumen, eta: number, B: number): number {
  if (eta >= limiteSgd(r, B)) return Infinity;
  const largo = teoriaSgd(r, [0, 0], eta, B, 6000, null);
  return largo[largo.length - 1];
}

export type Enjambre = {
  corridas: number;
  pasos: number;
  /** Posición de cada corrida en cada paso: [b₀, w₀, b₁, w₁, …] por paso. */
  pos: Float32Array;
  media: Float64Array;
  p10: Float64Array;
  p90: Float64Array;
};

/** Muchas corridas a la vez, con los distritos reales: cada paso sortea un lote de B para cada corrida. */
export function enjambre(r: Resumen, e0: Par, eta: number, B: number, pasos: number, tau: number | null, corridas: number, semilla: number): Enjambre {
  const pos = new Float32Array(2 * corridas * (pasos + 1));
  const media = new Float64Array(pasos + 1);
  const p10 = new Float64Array(pasos + 1);
  const p90 = new Float64Array(pasos + 1);
  const dado = azar(semilla);
  const sobras = new Float64Array(corridas);
  const todos = B >= r.n;
  for (let c = 0; c < corridas; c++) {
    pos[2 * c] = e0[0];
    pos[2 * c + 1] = e0[1];
  }
  const inv = 2 / B;
  for (let t = 0; t <= pasos; t++) {
    const aqui = 2 * corridas * t;
    let suma = 0;
    for (let c = 0; c < corridas; c++) {
      const b = pos[aqui + 2 * c];
      const w = pos[aqui + 2 * c + 1];
      sobras[c] = b * b + r.vx * w * w;
      suma += sobras[c];
    }
    media[t] = suma / corridas;
    const orden = Float64Array.from(sobras).sort();
    p10[t] = orden[Math.floor(0.1 * (corridas - 1))];
    p90[t] = orden[Math.ceil(0.9 * (corridas - 1))];
    if (t === pasos) break;
    const et = tasaEn(eta, t, tau);
    const sigue = aqui + 2 * corridas;
    for (let c = 0; c < corridas; c++) {
      const b = pos[aqui + 2 * c];
      const w = pos[aqui + 2 * c + 1];
      let gb = 0;
      let gw = 0;
      if (todos) {
        gb = 2 * b;
        gw = r.lambda * w;
      } else {
        for (let k = 0; k < B; k++) {
          const i = Math.floor(dado() * r.n);
          const error = b + w * r.xc[i] - r.r[i];
          gb += error;
          gw += error * r.xc[i];
        }
        gb *= inv;
        gw *= inv;
      }
      pos[sigue + 2 * c] = b - et * gb;
      pos[sigue + 2 * c + 1] = w - et * gw;
    }
  }
  return { corridas, pasos, pos, media, p10, p90 };
}
