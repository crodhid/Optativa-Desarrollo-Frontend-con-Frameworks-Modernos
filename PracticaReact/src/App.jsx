import { useState } from 'react'
import './App.css'
import { Cabecera } from './components/Cabecera'
import Pie from './components/Pie'


function App() {
  const [count, setCount] = useState(0)

  return(
    <main className='app'>
      <Cabecera></Cabecera>
      <Pie></Pie>
    </main>
  )
 
}

export default App
