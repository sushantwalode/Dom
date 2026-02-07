import React from 'react'

const Card = (props) => {
  return (

       <div className=' lg:w-[23vw] md:w-[30vw] sm:w-[45vw] lg:bg-green-400 md:bg-yellow-500 sm:bg-blue-500 bg-white flex items-center justify-content-center flex-col  rounded-[15px] text-black px-8 text-center py-8'>

      <img className='h-24 w-24 rounded-full object-center object-cover' src={props.elem.imageURL} alt="" />
      
      <h1 className='font-semibold text-2xl mt-2'>{props.elem.name}</h1>

      <h5 className=' text-blue-500 text-lg  hover:underline active:scale-93 cursor-pointer font-semibolld my-3'>{props.elem.role}</h5>
 
      <p className='text-sm font-medium leading-tight'>{props.elem.description}</p>
 
      <button onClick={()=>{
        props.deleteHandler(props.idx)
      }} className='px-4 py-2 rounded bg-red-500 text-white font-semibold active:scale-93 cursor-pointer mt-3'>Remove</button>
    </div>
  )
}

export default Card
