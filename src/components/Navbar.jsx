import React from 'react'
import logo from '../assets/logo.png'

function Navbar() {
  return (
    <div className='bg-white text-gray-800 w-full flex items-center justify-center rounded-md  h-[62px]'>
       
            <img src={logo} alt="" />
            <h2 className='text-2xl font-semibold'>Fire Base Contact App</h2>

        </div>
  )
}

export default Navbar