import {pelicula} from './datos.js';
import {sesiones} from './datos.js';
import { SelectorSesion } from './components/SelectorSesion';
import styles from './App.module.css';
import { ContadorEntradas } from './components/ContadorEntradas.jsx';
import { useState } from 'react';

function App() {
  const [seleccion, setSeleccion] = useState(0);

  return (
    <main className={styles.app}>
      <h1>{pelicula}</h1>
      <SelectorSesion sesiones={sesiones} enviarDatos={setSeleccion}></SelectorSesion>
      <ContadorEntradas></ContadorEntradas>
    </main>
  );
}

export default App;
