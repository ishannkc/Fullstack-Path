import React from 'react'
import { Routes,Route, BrowserRouter, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'

import './server'
import Vans from './pages/Vans/Vans'
import VanDetail from './pages/Vans/VanDetail'
import Layout from './components/Layout'
import Dashboard from './pages/Host/Dashboard'
import Income from './pages/Host/Income'
import Reviews from './pages/Host/Reviews'
import HostVans from './pages/Host/HostVans'
import HostVanDetail from './pages/Host/HostVanDetail'
import HostLayout from './components/HostLayout'
import HostVanInfo from './pages/Host/HostVanInfo'
import NotFound from './pages/NotFound'
import HostVanPricing from './pages/Host/HostVanPricing'
import HostVanPhotos from './pages/Host/HostVanPhotos'


function App() {
  /**
 * Challenge: Create a 404 page.
 * 
 * 1. Create a new component in the pages dir called "NotFound"
 * 2. Add the elements from the design. Style it if you want.
 * 3. Add a "catch-all" route as a nested route under the Route. 
 *    (It doesn't matter where amongst the children it is.)
 * 4. Use the NotFound component as the element for that catch-all route
 */

 return (
    <BrowserRouter>
     
      <Routes>
        <Route path = '/' element={<Layout/>}>
          <Route path="*" element={<NotFound />} />
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          
        
            <Route path="vans" element={<Vans />} />
            <Route path="vans/:id" element={<VanDetail />} />

          <Route path="host" element={<HostLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="income" element={<Income />} />
            <Route path="vans" element={<HostVans />} />

            <Route path="vans/:id" element={<HostVanDetail />}>
              <Route index element={<HostVanInfo/>}/>
              <Route path='pricing' element={<HostVanPricing/>}/>
              <Route path='photos' element={<HostVanPhotos/>}/>
            </Route>
            
            <Route path="reviews" element={<Reviews />} />
          
          </Route>

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App