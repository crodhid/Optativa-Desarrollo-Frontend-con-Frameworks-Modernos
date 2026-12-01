// Solo muestra la lista y avisa a App de lo que hace el usuario.
// No modifica nada por sí mismo.
export function ListaLectura({ lectura, onCambiarLeido, onQuitar }) {
  return (
    <ul>
      {lectura.map((libro) => (
        // Paso 9: experimento con la key.
        // Con key={indice}, al quitar un libro los demás cambian de índice y React
        // reutiliza los elementos por POSICIÓN. Como el input de la nota no tiene
        // estado (lo guarda el navegador), el texto se queda en la posición y parece
        // "pegado" al libro equivocado.
        // Con key={libro.id}, cada elemento se identifica por su libro, así que
        // la nota viaja con su libro al quitar otro.
        <li key={libro.id}>
          <span>{libro.titulo}</span>

          {/* Input SIN estado: el texto lo guarda el propio navegador */}
          <input type="text" placeholder="Nota..." />

          <label>
            {/* checked depende del estado: marcado si leido es true */}
            <input
              type="checkbox"
              checked={libro.leido}
              // Avisa a App de qué libro (por id) hay que marcar o desmarcar
              onChange={() => onCambiarLeido(libro.id)}
            />
            Leído
          </label>

          {/* Avisa a App de qué libro (por id) hay que quitar */}
          <button onClick={() => onQuitar(libro.id)}>Quitar</button>
        </li>
      ))}
    </ul>
  )
}