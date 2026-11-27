import { libros } from "../datos";

export function TarjetaLibro({ titulo, autor, paginas, disponible = true }) {
  return (
    <article>
      <h3>{titulo}</h3>
      <p>Autor: {autor}</p>
      <p>Páginas: {paginas}</p>
      <p style={{ color: disponible ? "green" : "gray" }}>
        {disponible ? "Disponible" : "Prestado"}
      </p>
      {/* Operador ternario que sale solo si cumple la condición */}
       {paginas < 200 && <span>Lectura corta</span>}
    </article>
  )
}