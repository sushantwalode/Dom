import React, { useState } from 'react'

const App = () => {

   const[name,setName] = useState('')
   const[email,setEmail] = useState('')
   const[profile,setProfile] = useState('')
  
  const [allUsers, setallUsers] = useState([])

  const submitHandler =(e)=>{
    e.preventDefault()

    const newAllUsers = [...allUsers]

    newAllUsers.push(name)

    console.log(newAllUsers) 
    setallUsers(newAllUsers)
    setName('')
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input type="text" placeholder="Enter name"  value={name}
         required onChange={(e)=>{ setName(e.target.value)
         }} />

            <input type="text" placeholder="Enter email"  value={email}
         required onChange={(e)=>{ setEmail(e.target.value)
         }} />

            <input type="text" placeholder="Enter profile"  value={profile}
         required onChange={(e)=>{setProfile(e.target.value)
         }} />
         

        <button>Submit</button>
      </form>
      {/* {allUsers.map((elem)=>{
        return <h1>{elem}</h1>
      })} */}
    </div>
  )
}

export default App
