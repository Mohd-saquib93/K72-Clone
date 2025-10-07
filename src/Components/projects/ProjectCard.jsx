import React from 'react'

const ProjectCard = (props) => {
  return (
    
          <>
          <div className='lg:w-1/2 group transition-all relative rounded-none hover:rounded-[50px] overflow-hidden h-full'>
          <img className='h-full w-full object-cover' src={props.image1} alt="" />
          <div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 left-0 h-full flex items-center justify-center w-full bg-black/10'>
            <h2 className='uppercase text-5xl font-[font1] border-2 rounded-full pt-2 px-4 text-white border-white '>Vior le projet</h2>
          </div>
          </div>
          <div className='lg:w-1/2 group transition-all relative rounded-none hover:rounded-[50px] overflow-hidden h-full'>
          <img className='h-full w-full object-cover' src={props.image2} alt="" />
          <div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 left-0 h-full flex items-center justify-center w-full bg-black/10'>
            <h2 className='uppercase text-5xl font-[font1] border-2 rounded-full pt-2 px-4 text-white border-white '>Vior le projet</h2>
          </div>
          </div>
          </>
          
  
        
  )
}

export default ProjectCard