import { useState } from 'react'


const App =()=> {

const [name,setName] = useState('')  
const [imageURL,setImageURL] = useState('')  
const [role,setRole] = useState('')
const [description,setDescription] = useState('')

  

const localData = JSON.parse(localStorage.getItem('all-users')) || []
const [allUsers,setAllUsers] = useState(localData)


const submitHandler = (e)=>{
  e.preventDefault()

  const oldUsers = [...allUsers];

  oldUsers.push({name, imageURL, role, description})

setAllUsers(oldUsers)
localStorage.setItem('all-users',JSON.stringify(oldUsers))

  setName('')
  setImageURL('')
  setRole('')
  setDescription('')
}
 
const deleteHandler = (idx) =>{
const copyUsers = [...allUsers]

const conf = confirm('Are You Sure For Delete This🤞🤞')
if(conf){
  copyUsers.splice(idx,1)
}else{
  alert('Element Not Deleted🤗🤗')
}

setAllUsers(copyUsers)
localStorage.setItem('all-users',JSON.stringify(copyUsers))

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
        place
        holder='Enter your name'/>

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

          <div className='px-4 py-10 gap-4 flex flex-wrap'>
            {allUsers.map(function(elem,idx){

       return <div key={idx} className=' lg:w-[23vw] md:w-[30vw] sm:w-[45vw] lg:bg-green-400 md:bg-yellow-500 sm:bg-blue-500 bg-white flex items-center justify-content-center flex-col  rounded-[15px] text-black px-8 text-center py-8'>
      <img className='h-24 w-24 rounded-full object-center object-cover' src={elem.imageURL} alt="" />

      <h1 className='font-semibold text-2xl mt-2'>{elem.name}</h1>

      <h5 className=' text-blue-500 text-lg  hover:underline active:scale-93 cursor-pointer font-semibolld my-3'>{elem.role}</h5>
 
      <p className='text-sm font-medium leading-tight'>{elem.description}</p>

      <button onClick={()=>{
        deleteHandler(idx)
      }} className='px-4 py-2 rounded bg-red-500 text-white font-semibold active:scale-93 cursor-pointer mt-3'>Remove</button>
      </div>
      })}
    </div>
    </div>
  )
}

export default App
