import React from 'react'
import notFound from '../assets/user.png'

function NotFound() {
  return (
    <div>
        <div className='flex flex-col justify-center items-center h-[80vh]'>
            <img src={notFound} alt="" />
            <h2 className='text-3xl font-bold text-white text-center'> Not Found Contacts</h2>
        </div>
    </div>
  )
}

export default NotFound