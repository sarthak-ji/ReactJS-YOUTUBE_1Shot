import React from 'react'

const Btns = ({text, color}) => {     // props..
  return (
    <div className='flex'>
        <button className={`text-xs rounded-md ${color} text-yellow-50`}>{text}</button>
    </div>
  )
}

export default Btns
