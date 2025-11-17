import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HeaderComponent/>
      <h1 style={{color:"black",}}>
        Welcome to Componets Demo
      </h1>
      <FooterComponent/>
    </>
  )
}

export default App
