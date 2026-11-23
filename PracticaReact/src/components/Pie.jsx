import { useState } from 'react'

let fechaActual = new Date();

function Pie() {
  const [count, setCount] = useState(0)

  return(
    <footer>© "2ºDAW" {fechaActual.getFullYear()}</footer>
  )
 
}

export default Pie