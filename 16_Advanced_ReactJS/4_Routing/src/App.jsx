import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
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
    const routesArray = [
      {
        path: '/',
        element: <Layout/>,
        children: [
          {path: '*', element: <NotFound/>},
          {index: true, element: <Home/>},
          {path: 'about', element: <About/>},
          {path: 'vans', element: <Vans/>},
          {path: 'vans/:id', element: <VanDetail/>},
          {
            path: 'host',
            element: <HostLayout/>,
            children:[
              {index: true, element: <Dashboard/>},
              {path: 'income', element: <Income/>},
              {path: 'vans', element: <HostVans/>},
              {
                path: 'vans/:id', 
                element: <HostVanDetail/>,
                children: [
                  {index: true, element: <HostVanInfo/>},
                  {path: 'pricing', element: <HostVanPricing/>},
                  {path: 'photos', element: <HostVanPhotos/>}
                ]
              },
              {path: 'reviews', element: <Reviews/>}
            ]
          }
        ]
      }
    ]

    const router = createBrowserRouter(routesArray)
 return (
    <RouterProvider router={router}/>
  )
}

export default App