import React from "react"

export default function App() {
    
    const [isGoingOut, setIsGoingOut] = React.useState(false)
    /**
     * Challenge:
     * - Make it so clicking the button flips that
     *   boolean value (true -> false, false -> true)
     */
    function flipValues(){
      setIsGoingOut(prev => {
        return !prev
      })
    }

    return (
        <main>
            <h1 className="title">Do I feel like going out tonight?</h1>
            <button 
            onClick={flipValues}
            className="value">{isGoingOut ? "Yes" : "No"}</button>
        </main>
    )
}
