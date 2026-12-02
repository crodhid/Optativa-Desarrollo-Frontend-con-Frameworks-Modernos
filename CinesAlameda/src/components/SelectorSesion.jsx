import { useState } from 'react'
import styles from './SelectorSesion.module.css'


export function SelectorSesion({sesiones, enviarDatos}) {
    const [selector, setSelector]= useState(0);

    const handleChange = ()=>{
        console.log(selector)
        enviarDatos(selector);
        
    }
    return(
        <section className={styles.selector}>
            <h2>1. Elige la sesión</h2>
            <select name="" id="" onChange={(e) => enviarDatos(Number (e.target.value))}>
                <option value="" key={0} >Selecciona una hora</option>
                    {sesiones.map((sesiones) => (
                            <option
                              key={sesiones.id}  
                              value = {sesiones.id}
                            >{sesiones.hora} {sesiones.sala }</option>
                          ))}
                
            </select>
        </section>
    )
}