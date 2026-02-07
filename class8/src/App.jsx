import React, { useEffect, useState } from 'react'
import axios from 'axios'
import User from './components/User'

const App = () => {

const [allData, setAllData] = useState([])

   const getData = async ()=>{
   const response = await axios.get('https://picsum.photos/v2/list')
   setAllData(response.data);
   
  }
  useEffect(function(){
    getData()
  },[])
  //useEffect kisibhi function ko call karne me aapko help karta hai eske sath ham dependencies bhi dete hai jaise ki(,[])

  return (
    <div>
      

      <div className='all-cards'>
        {allData.map(function (elem,idx){
        // return <h1 key={idx}> {elem.author} {idx+1}</h1>

        return <div key={idx}>
          
             <User elem={elem} />
        </div>
      })}

      </div>
    </div>
  )
}

export default App

// npm i axios
// import axios from axios
//  axios.get('url') to get data from any api->fake store api / lorem picsum,pokemonapi website
// axios ek external tool hai jisko alagse install karna padta hai 
// promise ki 3 state hoti hai (pending,accept,rejected)