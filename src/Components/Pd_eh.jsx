import React, {useState} from 'react'

const Pd_eh = (values) => {
    const {name, image, profession} = values;
    const [click, setClick] = useState(false)

    const handle = ()=>{
        setClick((prev=>!prev));
    }
  return (
    <div className='bg-white rounded-md'>
        <div className='w-44 h-68 border-2 border-black rounded-md shadow-2xl'>
            <img className='w-full h-36 rounded-t' src={image} alt="image" />
            <div className='mt-2 ml-2 mb-6 text-black'>
                <h2 className='text-md font-semibold'>{name}</h2>
                <h4 className='text-xs'>{profession}</h4>
            </div>
            <div className='mb-3'>
                <button onClick={()=>{handle()}} className={`text-xs ${click ? 'bg-green-400' : 'bg-blue-400' } text-zinc-100 ml-2`}>{click ? 'Friends': 'Add Friend'}</button>
            </div>
        </div>
    </div>
  )
}

export default Pd_eh
