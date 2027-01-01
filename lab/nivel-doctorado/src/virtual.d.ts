// Las fórmulas ya dibujadas: las escribe construir.mjs al armar la página.
declare module "virtual:formulas" {
  export const LINEA: Record<string, string>;
  export const BLOQUE: Record<string, string>;
}
// Un programa de Python que viaja como texto y corre en el navegador.
declare module "*.py" {
  const texto: string;
  export default texto;
}
