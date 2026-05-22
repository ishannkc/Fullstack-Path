import React from 'react'

/**
Challenge: 

Part 2: 
- Add a `<header>` element with an `<img />` element with the image of the 
  React logo inside (src="react-logo.png") and make sure to set the 
  width to something more manageable so it doesn't take up the whole screen.
  Also, as always, you should include some alt text on the image.
- Add an `<h1>` with some text describing the page. (E.g. "Reasons
  I'm excited to learn React"). Place it above the ordered list, then wrap
  the `<h1>` and `<ol>` inside a `<main>` element to keep our semantic
  structure flowing well.
- Add a `<footer>` after the list that says: 
    "© 20xx <last name here> development. All rights reserved."
 */

function Page(){
    return(
          <div>
            <header>
              <img src="/src/assets/react-logo.png" alt="reactlogo" width={40}/>
            </header>
            <main>
              <h1>Reasons I'm excited to learn React</h1>
              <ol>
                <li>React is common</li>
                <li>In Demand</li>
                <li>Simple and Efficient</li>
              </ol>
            </main>
            <footer>
              © 20xx KC development. All rights reserved.
            </footer>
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