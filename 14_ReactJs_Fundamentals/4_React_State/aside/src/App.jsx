import React from 'react'

function App() {

  const [state, setState] = React.useState('Yes')

  function handleState(){
    setState('Yes or No')
  }

  return (
    <main> 
            <h1 className="title">Is state important to know?</h1>
            <button 
            onClick={handleState}
            className="value">{state}</button>
        </main>
  )
}

export default App