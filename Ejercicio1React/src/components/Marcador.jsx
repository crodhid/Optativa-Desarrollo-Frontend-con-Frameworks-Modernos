import { useState } from 'react'
import './botones.css'

function Marcador() {
  /**
   * Variables en las cuales se irán actualizando los puntos de los dos 
   * equipos, pero de esta forma no se van actualizando al no estar en estados
   */
  // let puntosLocal = 0;
  // let puntosVisitante = 0;

  /**
   * Para poder actualizarlas hay que hacerlas en dos estados distintos
   */
  const [puntosLocal, setPuntosLocal] = useState(0);
  const [puntosVisitante, setPuntosVisitante] = useState(0);


  /**
   * Constante handle que es una funcion la cual hace que cuando se le da al
   * botón de empezar partido salta por consola el evento que la ejecuta
   * y una alerta de que empieza el aprtido
   * @param {*} e 
   */
  const handleEmpezar = (e) => {
    console.log(e)
    alert("¡Que empiece el partido!")
  }

  /**
   * Función que le llega el equipo y los puntos y dependiendo de lo que le llegue
   * suma unos puntos u otros a los marcadores de los distintos equipos
   * @param {*} equipo 
   * @param {*} puntos 
   */
  function anotar(equipo, puntos) {
    console.log(equipo + " +" + puntos)
    if (equipo == "Local") {
      setPuntosLocal(puntosLocal + puntos);
    } else {
      setPuntosVisitante(puntosVisitante + puntos);
    }
  }

  /**
   * Las funciones se pasan con lambda para poder mandarle los parámetros
   */
  return (
    <>
      <section>
        <div>
          <h1 className='equipo'>Local</h1>
          <h1 className='puntos'>{puntosLocal}</h1>
          <button className='boton' onClick={() => anotar("Local", 1)}>+1</button>
          <button className='boton' onClick={() => anotar("Local", 2)}>+2</button>
          <button className='boton' onClick={() => anotar("Local", 3)}>+3</button>
          <button className='boton' onClick={()=>{
            setPuntosLocal(puntosLocal => puntosLocal + 2);
            setPuntosLocal(puntosLocal => puntosLocal+ 1);
          }}>Canasta + adicional</button>
        </div>

        <div>
          <h1 className='equipo'>Visitante</h1>
          <h1 className='puntos'>{puntosVisitante}</h1>
          <button className='boton' onClick={() => anotar("Visitante", 1)}>+1</button>
          <button className='boton' onClick={() => anotar("Visitante", 2)}>+2</button>
          <button className='boton' onClick={() => anotar("Visitante", 3)}>+3</button>
        </div>
      </section>

      <button className='boton' onClick={handleEmpezar}>Empezar partido</button>
      <button className='boton' onClick={() => {
        setPuntosLocal(0)
        setPuntosVisitante(0)
      }}>
        Reiniciar
      </button>
      <h1>Diferencia Puntos {Math.abs((puntosLocal - puntosVisitante))}</h1>
    </>
  )
}

export default Marcador