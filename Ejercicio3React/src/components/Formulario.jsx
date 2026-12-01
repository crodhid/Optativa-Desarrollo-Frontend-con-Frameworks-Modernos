import { useState } from "react"

// onAnadir es una función que llega desde App
export function Formulario({ onAnadir }) {
  // Estado local: el texto que se está escribiendo.
  // Solo lo necesita este componente, por eso no sube a App.
  const [texto, setTexto] = useState("")

  // Se ejecuta al pulsar el botón
  const handleAnadir = () => {
    // trim() quita los espacios de los extremos: si queda vacío, no hacemos nada
    if (texto.trim() === "") {
      return
    }

    onAnadir(texto)   // mandamos solo el texto a App
    setTexto("")      // vaciamos el input
  }

  return (
    <div>
      {/* Input controlado: value viene del estado y onChange lo actualiza.
          e.target.value es el texto actual del input */}
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      {/* Sin paréntesis: React llama a handleAnadir cuando se pulsa */}
      <button onClick={handleAnadir}>Añadir</button>

      {/* Solo se muestra si hay algo escrito (condición booleana, sin trampa del 0) */}
      {texto.length > 0 && <p>Llevas {texto.length} caracteres</p>}
    </div>
  )
}