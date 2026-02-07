import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='flex justify-between px-8 py-4 bg-pink-500 mb-10 font-semibold rounded '>
      <h2 className='hover:underline cursor-pointer'>Navbar</h2>
        <input className='border-2' type="text" />

        <div className='flex gap-8 hover:underline cursor-pointer'>
          <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
             <Link to='/product'>Product</Link>
             <Link to='/courses'>Courses</Link>
        </div>
      </div>
  )
}

export default Navbar
