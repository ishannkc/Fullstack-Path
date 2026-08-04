import React from 'react'
import { Routes,Route, BrowserRouter, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'

import './server'
import Vans from './pages/Vans'
import VanDetail from './pages/VanDetail'



function App() {

   /**
   * Challenge: set up the code so we can use a layout route!
   * 
   * 1. Create a folder called "components"
   * 2. Create 2 new component files: Layout.jsx and Header.jsx
   * 3. Move the <header> code below to the Header component file. 
   *    (DON'T import that Header component here!)
   */
 return (
    <BrowserRouter>
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/vans" element={<Vans />} />
        <Route path="/vans/:id" element={<VanDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App