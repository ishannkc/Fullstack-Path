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

/** Challenge: 
 * Move the `main` element into its own component called "MainContent" 
 * and render that component inside the Page component.
 * 
 * Do the same with the `footer` element, moving it into a new
 * component called "Footer"
*/
function Header(){
  return (
    <>
      <header>
                <img src="/src/assets/react-logo.png" width="40px" alt="React logo" />
            </header>
    </>
  )
}
function MainContent(){
  return(
    <>
        <main>
                <h1>Reason I am excited to learn React</h1>
                <ol>
                    <li>React is a popular library, so I will be able to fit in with all the coolest devs out there! 😎</li>
                    <li>I am more likely to get a job as a front end developer if I know React</li>
                </ol>
            </main>
    </>
  )
}

function Footer(){
  return(
    <>
        <footer>
                <small>© 2024 Ziroll development. All rights reserved.</small>
            </footer>
    </>
  )
}
function Page() {
    return (
        <>
          < Header/>
          < MainContent/>
          <Footer/>
        </>
    )
}


export default App
export {Page}