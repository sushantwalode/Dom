// import  { useEffect, useState } from 'react'
// const App = () => {
//   const [counter, setCounter] = useState(0)
// const [title, setTitle] = useState('')
// useEffect(()=>{
//   console.log('useEffect is Running');
// },[counter,title])//dependencies // bina dependencies ke ye aise hi chalta hai 
//   return (
//     <div>
//       <h3>Input</h3>
//       <input
//        value={title} 
//        onChange={(e)=>
//         setTitle(e.target.value)
//       } type="text" 
//       placeholder='write here' />

//       <h1>{counter}</h1>
      
//       <button onClick={()=>{
//         setCounter(counter+1)
//       }}>Increase</button>
//     </div>
//   )
// }
// export default App

// //React -UI banana
// //useEffect()-> side by side changes 

// //agar UI ke upar koi bhi changes aa rahe hai to hame useEffect() chalta huva dikhai de raha hai.

import  { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

   const [username, setuserName] = useState('')
  const [number, setNumber] = useState(0)

const getData = async ()=>{
   const response = await axios.get('https://randomuser.me/api/')
    setuserName((response.data.results[0].name.first)+" "+(response.data.results[0].name.last));
    
  }
  useEffect(()=>{
    getData()
  },[number])
  return (
    <div>
      {username}

      <h1>{number}</h1>
      <button onClick={()=>{
        setNumber(number + 1)
      }}>Click here</button>
    </div>
  )
}

export default App
