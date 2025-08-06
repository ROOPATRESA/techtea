import React from 'react'
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom'
import Footer from '../components/Footer/Footer'
import Header from '../components/Header/Header'
import Home from '../components/pages/Home/Home'
import Plans from '../components/pages/Plans/Plans'
import Courses from '../components/pages/Courses/Courses'
import AboutUs from '../components/pages/AboutUs/AboutUs'

function LayoutRoutes() {
  return (
    <Router>
      <Header/>
<Routes>

  <Route path='/' element={<Home/>}/>
  <Route path='/services' element={<Plans/>}/>
  <Route path='/courses' element={<Courses/>}/>
  <Route path='/aboutus' element={<AboutUs/>}/>

</Routes>
<Footer/>




    </Router>
  )
}

export default LayoutRoutes
