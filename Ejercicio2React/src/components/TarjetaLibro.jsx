// disponible = true: valor por defecto si no se envía
export function TarjetaLibro({
  id,
  titulo,
  autor,
  paginas,
  disponible = true,
  yaAnadido,
  onAnadir,
}) {
  return (
    <article>
      <h3>{titulo}</h3>
      <p>Autor: {autor}</p>
      <p>Páginas: {paginas}</p>

      {/* Ternario: verde "Disponible" o gris "Prestado" */}
      <p style={{ color: disponible ? "green" : "gray" }}>
        {disponible ? "Disponible" : "Prestado"}
      </p>

      {/* &&: la etiqueta solo sale si tiene menos de 200 páginas */}
      {paginas < 200 && <span>Lectura corta</span>}

      {/* Al pulsar, avisa a App con el id y el título de este libro.
          Se desactiva si está prestado (!disponible) o ya está en la lista (yaAnadido) */}
      <button
        onClick={() => onAnadir({ id, titulo })}
        disabled={!disponible || yaAnadido}
      >
        Añadir a mi lista
      </button>
    </article>
  )
}