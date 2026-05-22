import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MyAwesomeNavbar, { MainContent } from './App.jsx'


const root = createRoot(document.getElementById('root'))

root.render(
  <div>
    <MyAwesomeNavbar/>
    <MainContent/>
  </div>
  
)
