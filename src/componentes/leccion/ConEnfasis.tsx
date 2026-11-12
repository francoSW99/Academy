/**
 * «**así**» en el contenido se lee como lo importante del párrafo.
 * Cuando la negrita abre la frase y después sigue texto normal («**Con reglas:** tú descubres…»), va con color:
 * en el tema oscuro, la negrita blanca no se distingue del texto que la sigue.
 */
export function ConEnfasis({ texto }: { texto: string }) {
  const trozos = texto.split(/\*\*(.+?)\*\*/g);
  const abre = trozos[0] === "" && trozos.length > 2 && trozos.slice(2).join("").trim() !== "";
  return trozos.map((trozo, k) =>
    k % 2 === 1 ? (
      <strong key={k} className={`font-medium ${abre && k === 1 ? "text-acento-texto" : "text-tinta"}`}>
        {trozo}
      </strong>
    ) : (
      trozo
    ),
  );
}
