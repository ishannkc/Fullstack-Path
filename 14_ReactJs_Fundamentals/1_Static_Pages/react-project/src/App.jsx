import React from 'react'

// <> = Fragments, allows to combine multiple JSX elements in a single React component
function App() {
  return (
    <> 
        <main>
          <img src="/src/assets/react-logo.png" alt="react logo" width={40}/>
          <h1>Fun Facts About React</h1>
          <ul>
              <li>Was first released in 2013</li>
              <li>Was originally created by Jordan Walke</li>
              <li>Has well over 200k stars on GitHub</li>
              <li>Is maintained by Meta</li>
              <li>Powers thousands of enterprise apps, including mobile apps</li>
          </ul>
        </main>
      </>
  )
}

export default App