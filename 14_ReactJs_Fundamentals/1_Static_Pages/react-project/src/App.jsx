import React from 'react'


/**
 * Challenge (part 1):
 * Create a custom "Page" component
 * 
 * It should return an ordered list with the reasons why you're
 * excited to be learning React :)
 * 
 * Render the Page component.
 */

function Page(){
    return(
          <div>
            <ol>
              <li>React is common</li>
              <li>In Demand</li>
              <li>Simple and Efficient</li>
            </ol>
          </div>
    )
}

function App() {
  return (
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
  )
}

export default App
export {Page}