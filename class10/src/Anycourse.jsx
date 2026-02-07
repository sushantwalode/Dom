import React from 'react'
import { useParams } from 'react-router-dom'

const Anycourse = () => {
   const params = useParams()

  return (

    <h1 className='text-3xl underline font-semibold fixed  left-[50vw] -translate-x-1/2 '> {params.id} About Page</h1>
  )
}

export default Anycourse
