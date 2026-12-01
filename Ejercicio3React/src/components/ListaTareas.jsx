import { Tarea } from "./Tarea"

// Solo reenvía las funciones a cada Tarea (hace de intermediario)
export function ListaTareas({ tareas, onCambiarHecha, onBorrar }) {
  // Retorno anticipado: si no hay tareas, mostramos un mensaje y no seguimos
  if (tareas.length === 0) {
    return <p>No hay tareas. ¡Añade una!</p>
  }

  return (
    <ul>
      {/* map crea una Tarea por cada tarea del array */}
      {tareas.map((tarea) => (
        <Tarea
          key={tarea.id}          // solo para React, NO llega como prop
          id={tarea.id}           // el id real: Tarea lo necesita para avisar a App
          texto={tarea.texto}
          hecha={tarea.hecha}
          onCambiarHecha={onCambiarHecha}
          onBorrar={onBorrar}
        />
      ))}
    </ul>
  )
}