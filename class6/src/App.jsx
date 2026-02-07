import React, { useState } from 'react'
import Card from './components/Card'

const App =()=> {

const [name,setName] = useState('')  
const [imageURL,setImageURL] = useState('')  
const [role,setRole] = useState('')
const [description,setDescription] = useState('')

const [allUsers,setAllUsers] = useState([])  



const submitHandler = (e)=>{
  e.preventDefault()

  setAllUsers([...allUsers,{name,imageURL,role,description}])

  setName('')
  setImageURL('')
  setRole('')
  setDescription('')
}

const deleteHandler = (idx) =>{
const copyUsers = [...allUsers]
copyUsers.splice(idx,1)
setAllUsers(copyUsers)
}
   
  return (
    <div className='h-screen bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e)}} 
        className='flex flex-wrap p-2 '>

        <input className= 'border-2 px-5 text-xl font-semibold py-2 rounded m-2 w-[48%]'
        type="text" 
        value={name}
        onChange={(e)=>{
          setName(e.target.value)}}
        placeholder='Enter your name'/>

        <input className= 'border-2 px-5 text-xl font-semibold py-2 rounded m-2 w-[48%]'
        type="text" 
        value={imageURL}
        onChange={(e)=>{
          setImageURL(e.target.value) }}
        placeholder='Image URL'/> 

        <input className= 'border-2 px-5 text-xl font-semibold py-2 rounded m-2 w-[48%]'
        type="text" 
         value={role}
        onChange={(e)=>{
          setRole(e.target.value)}}
        placeholder='Enter role'/>

        <input className='border-2 px-5 text-xl font-semibold py-2 rounded m-2 w-[48%]'
        type="text" 
         value={description}
        onChange={(e)=>{
          setDescription(e.target.value) }}
        placeholder='Enter Description'/>
        
        <button className='border-2 px-4 py-2 m-2 font-semibold text-xl active:scale-94 cursor-pointer rounded bg-sky-500 w-[100%]'>Create User</button>
      </form>
 
      <div className='px-4 flex flex-wrap gap-[20px] '>
        {allUsers.map(function(elem,idx){
         return <Card idx={idx} elem={elem} deleteHandler={deleteHandler}/>
        })}
      </div>
    </div>
  )
}

export default App
