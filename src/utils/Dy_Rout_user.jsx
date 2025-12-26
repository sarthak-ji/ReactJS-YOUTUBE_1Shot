import React from 'react'
import { Link } from 'react-router-dom'

const Dy_Rout_user = () => {
  return (
    <div className='w-full m-auto m-10'>
        <h1 className='text-red-200 text-5xl mb-2'>User</h1>
        <div className='flex w-full flex-col mt-5'>
            <Link className='p-3 bg-red-200 text-2xl mb-3 hover:bg-red-300' to = "/user/John"> John </Link>
            <Link className='p-3 bg-red-200 text-2xl mb-3 hover:bg-red-300' to = "/user/Ayush"> Ayush </Link>
            <Link className='p-3 bg-red-200 text-2xl mb-3 hover:bg-red-300' to = "/user/Abhinav"> Abhinav </Link>
        </div>
    </div>
  )
}

export default Dy_Rout_user
