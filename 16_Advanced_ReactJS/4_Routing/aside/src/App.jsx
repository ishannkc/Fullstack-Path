import React from 'react'
import { Routes,Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path = '/' element={<Home/>}/>
      <Route path = '/about' element={<About/>}/>
    </Routes>
  )
}

function Home(){
  return (
    <h1>Hello WOrld</h1>
  )
}

function About(){
  return(
    <h1>About Page</h1>
  )
}



export default App