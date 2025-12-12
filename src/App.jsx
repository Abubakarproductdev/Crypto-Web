import { useState } from 'react'
import Home from './pages/Home'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Chart from './pages/Chart'
import Pricing from './pages/Pricing'

function App() {
  const [count, setCount] = useState(0)
      const navigate = useNavigate()


  return (
    <>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/chart/:coinSymbol/:id' element={<Chart/>}/>
        <Route path='/pricing' element={<Pricing/>}/>

      
      </Routes>
     
    </>
  )
}

export default App
