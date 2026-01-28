import React from 'react';
import Navbar from './components/Navbar';




const App =()=>{
 
  // function btnClicked(a){
  //   console.log('Button is Clicked!!!',a);
  // }
 
  return (
   <div>
    {/* <button 
     onClick={function (){
      btnClicked(10)
     } 
    }
     className='bg-blue-500  py-2 px-3 m-2 rounded-xl font-bold active:scale-93 cursor-pointer'>
      Click To Download
      </button> */}

      <Navbar title= 'Sheriyans' color='red' links={['Home','About','Contact','Account']}/>
      <Navbar title= 'Apple' color='blue' links={['Apple','Mac','Ipad','Appstore']}/>
      
    
   </div>
  )
}
export default App 


// Condition Rendaring Concept Example :
// const user={
//   name:"smw",
//   age:21,
//   gender:"male"
// }
// const user2={
//   name:"Bixi",
//   age:20,
//   gender:"female"
// }

// return(
//   <div>
//    {user.gender=="male"? user.age > 10 ? <Men/> : <Women/> :<Women/>} 
//   </div>
// )