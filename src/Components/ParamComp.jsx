import React from 'react'
import { useParams } from 'react-router-dom'

// useParams(): how to fetch route parameters

const ParamComp = () => {
    const {id} = useParams()
  return (
    <div className='text-black'>
      Params: {id}
    </div>
  )
}

export default ParamComp
