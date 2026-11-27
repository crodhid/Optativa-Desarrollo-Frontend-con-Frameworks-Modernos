import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { TarjetaLibro } from './components/TarjetaLibro'
import { libros } from './datos'
import { Catalogo } from './components/Catalogo'

function App() {
  const [count, setCount] = useState(0)
  let primerLibro = libros[0];
  let segundoLibro = libros[1];

  return (
    <main>
      {/* Comentamos las tarjetaLibro */}
    {/* <TarjetaLibro autor={primerLibro.autor} titulo={primerLibro.titulo} paginas={primerLibro.paginas} disponible={true}></TarjetaLibro>
    <TarjetaLibro autor={segundoLibro.autor} titulo={segundoLibro.titulo} paginas={segundoLibro.paginas} disponible></TarjetaLibro> */}
    <Catalogo libros={[]}></Catalogo>
    </main>
  )
}

export default App
