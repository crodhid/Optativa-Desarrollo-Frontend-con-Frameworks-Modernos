import { useState } from "react"
import styles from './ContadorEntradas.module.css'

export function ContadorEntradas() {
    const [entradas, setEntradas] = useState(0);
    let estado = false;
    function sumar(){
        setEntradas(entradas + 1);
    }
    function restar() {
        setEntradas(entradas - 1);
    }
    return(
        <section className={styles.contador}>
            <h2>2. Entradas</h2>
            <button disabled={entradas==0?true:false}
            onClick={()=>restar()}> - </button>
            <span> {entradas} </span>
            <button onClick={()=>sumar()}> + </button>
        </section>
    )
}