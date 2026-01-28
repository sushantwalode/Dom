import React from 'react';
const Navbar= (props)=>{
    console.log(props.color);
  return (
     <div style={{backgroundColor:props.color}} className=" font-bold px-7 py-6 m-2 mb-2 rounded flex  items-center justify-between">
     <h2>{props.title}</h2>   
     <div className='flex gap-10'>
     {props.links.map(function(elem,idx){
        return <h3 key={idx}>{elem}</h3>
     })}
     </div> 
    </div>
  )
}
export default Navbar