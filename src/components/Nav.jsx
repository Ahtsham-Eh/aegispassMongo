import React from 'react'

const navbar = () => {
  return (
    <nav className='flex items-center justify-between bg-black h-13'>
      <div className='logo font-bold text-cyan-50 text-center text-2xl'>
        <span className="text-red-800">&lt; </span>
        Aegis
        <span className='text-red-800'>Pass</span>
        <span className="text-red-800"> /&gt;</span>
      </div>
      <div className="iconofnav m-5">
        <lord-icon
          src="https://cdn.lordicon.com/fgxwhgfp.json"
          trigger="hover"
          colors="primary:#911710,secondary:#ffffff"
          style={{ "width": '50px', 'height': "40px" }}>
        </lord-icon>
      </div>
    </nav >
  )
}

export default navbar
