import { TarjetaLibro } from './TarjetaLibro'

// Recibe:
//  - libros: los libros a pintar
//  - onAnadir: función de App para añadir a la lista (solo la reenvía a las tarjetas)
//  - lectura: la lista de lectura, para saber qué libros ya están añadidos
export function Catalogo({ libros, onAnadir, lectura }) {
  // Retorno anticipado: si no hay libros, mostramos un mensaje y no seguimos
  if (libros.length === 0) {
    return <p>No hay libros que coincidan.</p>
  }

  return (
    <div>
      {/* map crea una TarjetaLibro por cada libro */}
      {libros.map((libro) => (
        <TarjetaLibro
          key={libro.id}                  // solo para React, NO llega como prop
          id={libro.id}                   // el id real, para que la tarjeta lo use
          titulo={libro.titulo}
          autor={libro.autor}
          paginas={libro.paginas}
          disponible={libro.disponible}
          // some devuelve true si algún elemento de lectura tiene ese id
          yaAnadido={lectura.some((l) => l.id === libro.id)}
          onAnadir={onAnadir}
        />
      ))}
    </div>
  )
}