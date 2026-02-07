import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import RandomAbout from './pages/RandomAbout'
import Men from './pages/Men'
import Women from './pages/Women'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Cohort1 from './pages/Cohort1'
import Anycourse from './Anycourse'

import NotFound from './pages/NotFound'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/product' element={<Product/>} />
        <Route path='/courses' element={<Courses/>} />

        {/* Nested Routes */}
        <Route path='/product/men' element={<Men/>} />
        <Route path='/product/women' element={<Women/>} />

        {/* Dynamic Routes */}
        <Route path='/about/:id' element={<RandomAbout/>} />

        {/* Nested Dynamic Routes */}
         <Route path='/courses/:id' element={<Anycourse/>} />
         <Route path='/courses/:id/detail' element={<CourseDetail/>} />
         
        {/* Not Found Page */}
        <Route path='/*' element={<NotFound/>}/>
         
         
      </Routes>
      
    </div>
  )
}

export default App

// 1. React Router DOM
// 2. first we create a external file is npm i react-router-dom
// 3. in main.jsx import { BrowserRouter} from 'react-router-dom'
// 4. wrap <App/> by BrowserRouter in main.jsx file
// 5. In App.jsx import {Route, Routes} from 'react-router-dom'
// 6. make <>Routes (collection of all route) and inside <Routes> make <Route> <Routes/>
// 7. In <Route/> mention path (where to go) and elements (what to render)
// 8.  In Navbar Use <Link> by 'react-router-dom' tag to redirect any specific route
// 9. Make Navbar Component as well and add it before <Router> in <App.jsx>
// 10. Nested Routes can be made by writing in this way -path="/product/men"
// 11. Dynamic Routes can be made by writing this way -path="product/:id"
// 12. You can acces id by using useParams hook