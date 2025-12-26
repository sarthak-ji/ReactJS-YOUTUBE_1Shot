// import React from 'react'

// const Home = () => {
//   return (
//     <>
//     <div className='border-black border-2 rounded-md w-72 h-48 '>
//       <div className='bg-zinc-200 h-full rounded-md'>
//         <h1 className='text-blue-500 font-semibold text-3xl pl-24 pb-1'>HOME</h1>
//         <p className='w-full font-semibold text-sm text-black pb-3'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus reprehenderit nam maxime repellendus expedita autem veritatis temporibus est nemo alias impedit, iure veniam distinctio corrupti!</p>
//         <button className='bg-blue-400 rounded-full text-white text-xs'>Explore Now</button>
//       </div>
//     </div>
//     </>
//   )
// }

// export default Home


import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate = useNavigate()  // another Hook!

  const handleClick = () => {
      navigate("/about")
  }

  return (
    <div className='text-black'>
        Home Page
        <button className='text-zinc-300' onClick={handleClick}>Move to About Page</button>
    </div>
  )
}

export default Home
