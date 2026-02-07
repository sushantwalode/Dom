import React from 'react'
import {useParams} from 'react-router-dom'

const CourseDetail = () => {
    const params = useParams()
  return (
   <div>
     <h1 className='text-3xl underline font-semibold fixed  left-[50vw] -translate-x-1/2 '> {params.id}Course Detail Page</h1>
   </div>
  )
}

export default CourseDetail