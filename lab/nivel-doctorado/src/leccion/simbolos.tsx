import type { Simbolo } from "../piezas/formula";

/** Un símbolo, un nombre y un valor en esta lección. Sale al tocarlo en cualquier fórmula. */
export const SIMBOLOS: Record<string, Simbolo> = {
  tasa: { nombre: "η, tasa de aprendizaje", que: "Cuánto avanzas por cada unidad de pendiente. La eliges tú antes de entrenar." },
  tasam: { nombre: "η*, la mejor tasa fija", que: "La que llega en menos pasos. Con el ingreso centrado vale 0,217." },
  grad: { nombre: "∇J, el gradiente", que: "Todas las pendientes del error juntas: una por cada peso." },
  grad1: { nombre: "J′(w), la pendiente", que: "Cuánto cambia el error si w sube un poco. En w = 5 vale −265,6." },
  curv: { nombre: "λ, la curvatura", que: "Cuánto cambia la pendiente cuando w se mueve 1. Aquí es 2 · varianza del ingreso = 7,22." },
  lmax: { nombre: "L, la curvatura más grande", que: "La de la dirección más empinada. Fija el límite de η." },
  mumin: { nombre: "μ, la curvatura más chica", que: "La de la dirección más plana. Fija cuánto hay que esperar." },
  kappa: { nombre: "κ, número de condición", que: "L ÷ μ: cuántas veces más empinada es una dirección que la otra." },
  opt: { nombre: "El asterisco: el óptimo", que: "El valor donde el error es mínimo. Aquí w* = 41,79." },
  err: { nombre: "e, la distancia al mínimo", que: "Lo que le falta a w para llegar: e = w − w*. Parte en −36,79." },
  fac: { nombre: "El factor por paso", que: "Por cuánto se multiplica la distancia al mínimo en cada paso. Bajo 1, te acercas." },
};
