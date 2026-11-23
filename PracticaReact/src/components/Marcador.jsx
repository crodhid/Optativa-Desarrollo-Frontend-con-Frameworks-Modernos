import { useState } from 'react'
import './botones.css'


let fechaActual = new Date();

function Marcador() {
  const [count, setCount] = useState(0)

  return(
    <section>
        <div>
            <h1>Local - O</h1>
            <button className='boton'>+1</button>
            <button className='boton'>+2</button>
            <button className='boton'>+3</button>
        </div>

        <div>
            <h1>visitante - O</h1>
            <button className='boton'>+1</button>
            <button className='boton'>+2</button>
            <button className='boton'>+3</button>
        </div>
    </section>
  )
 
}

export default Pie