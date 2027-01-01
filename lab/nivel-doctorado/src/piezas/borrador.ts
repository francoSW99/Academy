import { useState } from "react";

/** Lo que escribes queda en este navegador: sigue ahí al recargar la página, al cambiar de vista o si se publica otra versión. */
export function usarBorrador(clave: string, inicial: string): [string, (v: string) => void] {
  const donde = `academy-muestra:${clave}`;
  const [valor, setValor] = useState(() => {
    try {
      return localStorage.getItem(donde) ?? inicial;
    } catch {
      return inicial;
    }
  });
  const guarda = (nuevo: string) => {
    setValor(nuevo);
    try {
      if (nuevo === inicial) localStorage.removeItem(donde);
      else localStorage.setItem(donde, nuevo);
    } catch {
      /* sin permiso para guardar: vale solo para esta visita */
    }
  };
  return [valor, guarda];
}
