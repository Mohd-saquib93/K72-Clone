import React, { useRef } from 'react'
import { Link,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import Navbar from './Components/Navigation/Navbar'
import FullScreenNav from './Components/Navigation/FullScreenNav'


function App() {

 
  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      <FullScreenNav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Agence' element={<Agence />} /> 
        <Route path='/Projects' element={<Projects />} /> 

      </Routes>
    </div>
  )
}

export default App