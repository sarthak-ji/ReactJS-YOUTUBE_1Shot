import React from 'react'
import Nav_part2 from './Nav_part2'

const Navbar = () => {
  return (
    <>
      <nav className='w-full bg-emerald-950 flex py-5 px-10 absolute top-0 items-center justify-between'>
        <h2 className='text-2xl'>Sheryians</h2>
        <Nav_part2 />
      </nav>
    </>
  )
}

export default Navbar
