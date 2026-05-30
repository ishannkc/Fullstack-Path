import React from 'react'

function App() {

  const [state, func] = React.useState('Yes')


  return (
    <main> 
            <h1 className="title">Is state important to know?</h1>
            <button className="value">{state}</button>
        </main>
  )
}

export default App