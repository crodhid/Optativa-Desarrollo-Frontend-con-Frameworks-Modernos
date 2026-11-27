import { TarjetaLibro } from './TarjetaLibro'

/**
 * Recibe los libros como prop.
 * Si el array está vacío, devuelve un mensaje (retorno anticipado).
 * Si no, el .map crea una TarjetaLibro por cada libro.
 */
export function Catalogo({ libros }) {
  if (libros.length === 0) {
    return <p>No hay libros que coincidan.</p>
  }

  return (
    <div>
      {libros.map((libro) => (
        <TarjetaLibro
          key={libro.id}
          titulo={libro.titulo}
          autor={libro.autor}
          paginas={libro.paginas}
          disponible={libro.disponible}
        />
      ))}
    </div>
  )
}