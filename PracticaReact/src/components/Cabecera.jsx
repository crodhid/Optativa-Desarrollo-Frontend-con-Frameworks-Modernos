import { useState } from 'react'


/**
 * Función que me devuelve un header con el marcador y el nombre de mi pabellon guardado
 * en una constante, esto estamos haciendolo por exportación nombrada
 * @returns 
*/
export function Cabecera() {
    const NOMBREPABELLON = "Pichulas"
    const [count, setCount] = useState(0)

    return (
        <header>
            <h1>Marcador</h1>
            <p>{NOMBREPABELLON}</p>
        </header>
    )

}
