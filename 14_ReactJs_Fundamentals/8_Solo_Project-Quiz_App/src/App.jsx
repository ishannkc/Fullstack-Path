import React, { useState } from 'react'
import Home from './components/Home'
import Quiz from './components/Quiz'

function App() {
  const [page, setPage] = useState('home')
  return (
    <main>
      { page === 'home' && <Home setPage={setPage}/>}

      {page === 'quiz' && <Quiz/>}
    </main>
  )
}

export default App