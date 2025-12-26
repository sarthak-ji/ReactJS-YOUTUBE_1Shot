import React from 'react'

const Nav_Music = ({data}) => {
  return (
    <>
        <div className='flex items-center justify-between absolute w-full px-16 py-8'>
            <h3 className='text-orange-600 font-semibold text-4xl italic'>Orange</h3>
            <div className='bg-orange-600 text-zinc-100 rounded-full text-sm flex items-center justify-center h-10 w-32'>
              <h3 className='pr-2'>Favourites</h3>
              <h3 className='bg-slate-100 rounded-full pl-2 pr-2 text-orange-600'>{data.filter(item => item.added).length}</h3>
            </div>
            
        </div>
    </>
  )
}

export default Nav_Music
