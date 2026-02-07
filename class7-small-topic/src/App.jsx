import React from 'react'
import Card from './components/Card'

const App = () => {

  const cardData1 = {
  username: 'ChhotaRai',
  role: 'Engineer',
  email:'smw@gamil.com',
  profile:'https://images.unsplash.com/photo-1622925930212-b5b1606f0aab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWVuc3xlbnwwfHwwfHx8MA%3D%3D'
} 
 const cardData2 = {
  username: 'ShubhamFF',
  role: 'Gamer',
  email:'Shubham@gamil.com',
  profile:'https://plus.unsplash.com/premium_photo-1679972544019-bfd2ee8bfcaf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGdhbWVyfGVufDB8fDB8fHww'
}
  return (
    <> 
     <Card cardData= {cardData1}/>
     <Card cardData = {cardData2}/>
    </>
  )
}

export default App

// fragments kya hai khali tag hai jaise ki for exmple
// (<>) start and end with (</>)

// bina div banaye ham eska use kar sakte hai kyu ki bina div ke multiple chize ham run nahi kar sakte so ham div tag use karte hai ya fir fragments.

// difference is that ki ham fragments ko id vagire nahi de sakte ye bas chizo ko content karke rakhta hai or div id vagiara sab possible hai.