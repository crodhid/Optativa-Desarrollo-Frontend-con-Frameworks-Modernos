import { useState } from 'react'
import './App.css'
import { libros } from './datos'
import { Buscador } from './components/Buscador'
import { Caja } from './components/Caja'
import { Catalogo } from './components/Catalogo'
import { ListaLectura } from './components/ListaLectura'

function App() {
  // ESTADO 1: el texto que el usuario escribe en el buscador
  const [busqueda, setBusqueda] = useState("")

  // ESTADO 2: la lista de lectura. Empieza vacía.
  // Cada elemento tiene la forma { id, titulo, leido: false }
  const [lectura, setLectura] = useState([])

  // DATO DERIVADO 1: no es estado, se recalcula en cada renderizado.
  // Libros del catálogo cuyo título incluye lo buscado (sin distinguir mayúsculas)
  const librosFiltrados = libros.filter((libro) =>
    libro.titulo.toLowerCase().includes(busqueda.toLowerCase())
  )

  // DATO DERIVADO 2 (Paso 8): cuántos libros de la lista quedan por leer.
  // !l.leido significa "no leído", así que filter deja solo los pendientes
  // y .length los cuenta. Tampoco es estado: se calcula a partir de lectura.
// 1. Nos quedamos solo con los libros que NO están leídos
const pendientes = lectura.filter(function (libro) {
  //el return mete dentro del array
  return libro.leido === false
})

// 2. Contamos cuántos hay
const porLeer = pendientes.length

  // Añade un libro a la lista de lectura.
  // [...lectura, nuevo] crea un ARRAY NUEVO: copia los que había y añade el nuevo.
  // (Nunca uses lectura.push: modifica el mismo array y React no repinta.)
  const anadir = (libro) => {
    setLectura([...lectura, { id: libro.id, titulo: libro.titulo, leido: false }])
  }

  // Marca o desmarca "leído" en el libro con ese id.
  // map recorre la lista: en el libro buscado devuelve una COPIA con leido invertido
  // y a los demás los deja igual.
 const cambiarLeido = (id) => {
  // 1. Creamos una lista nueva, recorriendo la lista actual libro por libro
  const listaNueva = lectura.map(function (libro) {

    // 2. Si es el libro que han marcado...
    if (libro.id === id) {
      // ...devolvemos una copia suya con "leido" cambiado
      return {
        id: libro.id,
        titulo: libro.titulo,
        leido: !libro.leido   // si era true pasa a false, y si era false pasa a true
      }
    }

    // 3. Si NO es ese libro, lo devolvemos tal cual
    return libro
  })

  // 4. Guardamos la lista nueva como estado
  setLectura(listaNueva)
}

  // Quita el libro con ese id.
  // filter devuelve un array nuevo con todos MENOS el que tiene ese id.
  const quitar = (id) => {
  const listaNueva = []

  for (let i = 0; i < lectura.length; i++) {
    // Si NO es el libro que quitamos, lo copiamos a la lista nueva
    if (lectura[i].id !== id) {
      listaNueva.push(lectura[i])
    }
  }

  setLectura(listaNueva)
}

  return (
    <main>
      {/* onBuscar es setBusqueda: el Buscador le pasa el texto escrito */}
      <Buscador onBuscar={setBusqueda} />

      <Caja titulo="Catálogo">
        <p>Mostrando {librosFiltrados.length} de {libros.length} libros</p>
        <Catalogo
          libros={librosFiltrados}
          onAnadir={anadir}
          lectura={lectura}
        />
      </Caja>

      <Caja titulo="Mi lista de lectura">
        {/* Paso 8: la trampa del 0.
            Con {lectura.length && <p>...</p>}, si la lista está vacía, lectura.length
            vale 0 y React PINTA ese 0 en pantalla (el número 0 sí se pinta).
            Solución: usar una condición que sea un booleano de verdad (length > 0).
            Además, con el ternario mostramos un mensaje cuando la lista está vacía. */}
        {lectura.length > 0 ? (
          <p>Te quedan {porLeer} libros por leer</p>
        ) : (
          <p>Todavía no has añadido ningún libro</p>
        )}

        <ListaLectura
          lectura={lectura}
          onCambiarLeido={cambiarLeido}
          onQuitar={quitar}
        />
      </Caja>
    </main>
  )
}

export default App