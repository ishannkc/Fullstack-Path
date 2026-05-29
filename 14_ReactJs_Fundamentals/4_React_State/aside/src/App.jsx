import React from 'react'

function App() {
  
  function handleClick() {
    console.log("I was clicked!")
  }
  
  /**
   * Challenge: Log something to the console when the mouse
   * hovers over the image
   */
  
  return (
    <main className="container">
      <img
      onMouseOver={e => console.log("Mouse HOvered")}
        src="https://picsum.photos/640/360"
        alt="Placeholder image from Picsum"
      />
      <button onClick={handleClick}>Click me</button>
    </main>
  )
}

export default App