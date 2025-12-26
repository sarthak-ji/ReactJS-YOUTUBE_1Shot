import React from 'react'

const Card = (props) => {
  return (
    <div className='h-96 w-60 p-6 rounded-xl bg-orange-200 text-black inline-block text-center m-6 '>
      <img className='h-36 w-28 rounded-full ml-12 mt-4' src={props.photo} alt="img" />
      <h2 className='text-2xl'>{props.username}</h2>
      <h3 className='text-sm text-blue-500'>{props.occupation}</h3>
      <h2>{props.city}, {props.age}</h2>
      <button className='bg-orange-950 text-emerald-50 mt-10 mb-10'>Add friend</button>
    </div>
  )
}

export default Card
