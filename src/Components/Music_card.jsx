import React, {useState} from 'react'

const Music_card = (props) => {
    const {name, image, singer} = props;

    const [click, setClick] = useState(false);
    const handle = ()=>{
        setClick(prev => !prev);
    }


  return (
    <>
        <div className='bg-zinc-50 h-28 w-64 flex rounded-md pt-4 pl-4 border-2 border-orange-600'>
            <div className='bg-white w-20 h-20 rounded-md  '>
                <img className='rounded-md' src={image} alt="image" />
            </div>
            <div className='ml-4'>
                <h3 className='text-black font-semibold '>{name}</h3>
                <h4 className='text-black text-xs'>{singer}</h4>
                <div className='translate-x-4 translate-y-2'>
                    <button onClick = {()=>(handle())} className={`${click ? 'bg-blue-500' : 'bg-orange-600'} text-xs -translate-x-4 rounded-md`} >{click ? "Added" : "Add to Favourites"}</button>
                </div>
            </div>
            
            
        </div>
    </>
  )
}

export default Music_card
