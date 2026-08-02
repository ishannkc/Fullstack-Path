import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Routes} from 'react-router-dom'


/**
 * Challenge: set up the BrowserRouter and Routes!
 * Note: nothing will render to the page yet.
 */
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      {/* <App /> */}
    </Routes>
  </BrowserRouter>
  
)
