import { useState } from 'react'
import './App.css'
import { ListaTareas } from './components/ListaTareas'
import { Formulario } from './components/Formulario'

function App() {
  // ESTADO: la lista de tareas
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Estudiar React", hecha: false },
    { id: 2, texto: "Estudiar js", hecha: true },
    { id: 3, texto: "Estudiar PHP", hecha: false },
  ])

  // Añade una tarea. Recibe solo el texto y crea el objeto completo.
  // [...tareas, nuevaTarea] crea un ARRAY NUEVO: copia las que había y añade la nueva.
  // (Nunca uses tareas.push: modifica el mismo array y React no repinta.)
  const anadir = (texto) => {
    const nuevaTarea = { id: Date.now(), texto: texto, hecha: false }
    setTareas([...tareas, nuevaTarea])
  }

  // Marca o desmarca "hecha" en la tarea con ese id.
  // map recorre la lista y lo que se devuelve en cada return es lo que se
  // mete en esa posición de la lista nueva.
  const cambiarHecha = (id) => {
    const listaNueva = tareas.map(function (tarea) {
      // Si es la tarea marcada, devolvemos una COPIA con hecha al revés
      if (tarea.id === id) {
        return {
          id: tarea.id,
          texto: tarea.texto,
          hecha: !tarea.hecha,   // true pasa a false y false pasa a true
        }
      }
      // Si no es esa tarea, la devolvemos tal cual
      return tarea
    })

    setTareas(listaNueva)
  }

  // Borra la tarea con ese id.
  // Creamos una lista nueva y copiamos todas MENOS la que queremos borrar.
  // El push es correcto porque se hace sobre listaNueva, no sobre el estado.
  const borrar = (id) => {
    const listaNueva = []

    for (let i = 0; i < tareas.length; i++) {
      if (tareas[i].id !== id) {
        listaNueva.push(tareas[i])
      }
    }

    setTareas(listaNueva)
  }

  // DATO DERIVADO: no es estado, se recalcula en cada renderizado.
  // Contador que sube por cada tarea que todavía no está hecha.
  let pendientes = 0

  for (let i = 0; i < tareas.length; i++) {
    if (tareas[i].hecha === false) {
      pendientes = pendientes + 1
    }
  }

  // Mensaje según el estado de la lista.
  // Si usáramos {tareas.length && ...} con la lista vacía saldría un 0 en pantalla,
  // porque React sí pinta el número 0. Por eso al final comparamos con !== "".
  let mensaje = ""

  if (tareas.length > 0 && pendientes > 0) {
    mensaje = "Te quedan " + pendientes + " tareas pendientes"
  } else if (tareas.length > 0 && pendientes === 0) {
    mensaje = "¡Todo hecho! 🎉"
  }

  return (
    <main>
      {/* onAnadir es la función anadir: el Formulario le pasa el texto escrito */}
      <Formulario onAnadir={anadir} />

      {/* Solo se muestra si hay mensaje */}
      {mensaje !== "" && <p>{mensaje}</p>}

      <ListaTareas
        tareas={tareas}
        onCambiarHecha={cambiarHecha}
        onBorrar={borrar}
      />
    </main>
  )
}

export default App