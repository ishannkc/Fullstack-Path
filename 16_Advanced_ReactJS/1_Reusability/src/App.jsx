import React, { createContext, useContext } from "react"
import Header from "./components/Header"
import Button from "./components/Button"

/**
 * Challenge: set up the context again on your own!
 */

const ThemeContext = createContext()

export default function App() {
    return (
      <ThemeContext.Provider value='light'>
          <div className="container dark-theme">
              <Header />
              <Button />
          </div>
        </ThemeContext.Provider>
    )
}

export {ThemeContext}