import React, { useState } from 'react'
import Men from './components/Men'
import Women from './components/Women'

const App = () => {

  //  const [marks,setMarks]= useState([88,58,27,98,49,22])
   
  //  function graceStudent(){
  //  const newMarks = marks.map(function(elem){
  //   if (elem>95){
  //     return elem
  //   }else{
  //     return elem + 5
  //   }
  //  })    
  //  setMarks(newMarks)
  //  }


  // return (
  //   <div className='font-bold text-2xl m-2 py-2 px-2'>
  //    {marks.map(function(elem,idx){
  //     //jab map karte hai to har ek element ke liye react ko ek unique key dena jaruri hota hai
  //     return <h1 key={idx}>Student marks {idx+1} = {elem} ({ elem>33? 'PASS':'FAIL'})</h1>
  //    })}
  //    <button onClick={graceStudent} className='bg-blue-500 w-fit text-2xl rounded px-4 py-2 m-2 font-bold active:scale-95 cursor-pointer'>Give them Grace</button>
  //   </div>

    
    
  // )

  const [gender , setGender] = useState('Male')
  function changeGender(){
    if (gender=='Male'){
      setGender('Female')
    }else{
      setGender('Male')
    } 
  }
  return (
   <div>
    <h1 className='text-2xl  m-2'>{gender}</h1>
    <button onClick={changeGender} className='bg-linear-to-bl from-blue-700 to-green-800 w-fit rounded px-2 py-1 m-2 text-2xl active:scale-93 cursor-pointer' > Change gender</button>

    {gender =='Male' ? <Men/>: <Women/>}
   </div>
  )
} 

export default App

// // Two way handling of state

//  <button onClick={()=>{
//      if(num<arr.length-1){
//       setNum(num+1)
//      } 

// // Use state to create a counter application with increase,decrease and jump by 5 functionality.

// const [num, setNum] = useState(0);
// return(
//  <h1 className='text-4xl font-bold px-4 py-2'>{king} & {queen}</h1>
//       <button onClick={changeKing} 
//       className='bg-blue-500 w-fit text-2xl rounded px-4 py-2 m-2 font-bold active:scale-95 cursor-pointer'>change King</button>
//  <h1 className='text-4xl font-bold px-4 py-2'>{num}</h1>
//       <button onClick={()=>{
//         setNum(num+1)
//       } }
//       className='bg-blue-500 w-fit text-2xl rounded px-4 py-2 m-2 font-bold active:scale-95 cursor-pointer'>Increase</button>

//        <button onClick={()=>{
//         setNum(num-1)
//       } }
//       className='bg-blue-500 w-fit text-2xl rounded px-4 py-2 m-2 font-bold active:scale-95 cursor-pointer'>Decrease</button>

//       <button onClick={()=>{
//         setNum(num+5)
//       }}
//        className='bg-blue-500 w-fit text-2xl rounded px-4 py-2 m-2 font-bold active:scale-95 cursor-pointer'>jump by 5</button>
// })