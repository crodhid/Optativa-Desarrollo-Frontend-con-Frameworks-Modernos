import { useState } from 'react'
import './App.css'
import { Cabecera } from './components/Cabecera'
import Pie from './components/Pie'
import Marcador from './components/Marcador'


function App() {
  const [count, setCount] = useState(0)

  return(
    <main className='app'>
      <Cabecera></Cabecera>
      <Pie></Pie>
      <Marcador></Marcador>
    </main>
  )
 
}

export default App
