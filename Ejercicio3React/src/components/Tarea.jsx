// Muestra una tarea y avisa a App cuando el usuario la marca o la borra.
// No modifica nada por sí misma.
// (La key nunca llega como prop: React la usa por dentro)
export function Tarea({ id, texto, hecha, onCambiarHecha, onBorrar }) {
  return (
    <li>
      {/* Ternario: tachado si está hecha, normal si no */}
      <span style={{ textDecoration: hecha ? "line-through" : "none" }}>
        {texto}
      </span>

      {/* &&: la etiqueta solo sale si la tarea está hecha */}
      {hecha && <span> ✔ Hecha</span>}

      <label>
        {/* checked depende de la prop: marcado si hecha es true */}
        <input
          type="checkbox"
          checked={hecha}
          // Avisa a App de qué tarea (por id) hay que marcar o desmarcar
          onChange={() => onCambiarHecha(id)}
        />
        Hecha
      </label>

      {/* Avisa a App de qué tarea (por id) hay que borrar */}
      <button onClick={() => onBorrar(id)}>Borrar</button>
    </li>
  )
}