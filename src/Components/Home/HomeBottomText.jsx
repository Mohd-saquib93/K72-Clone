import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-2 overflow-x-hidden overflow-y-hidden'>
      <p className='absolute lg:w-[17vw] w-62  lg:right-8 right-0  lg:bottom-30 bottom-28 lg:text-sm text-xs font-[font1] leading-tight'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
      <div className='mb-2 lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-22 flex items-center  lg:px-6 px-4 pt-4 pb-3 border-white rounded-full uppercase'>
      <Link className='text-[6vw] lg:mt-2 ' to='/projects'>Projects</Link>
      </div>

        <div className='mb-2 lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-22 flex items-center lg:px-6 px-4 pt-4 pb-3 border-white rounded-full uppercase'>
      <Link className='text-[6vw] lg:mt-2' to='/Agence'>Agence</Link> 
      </div>
       
    </div>
  )
}

export default HomeBottomText
