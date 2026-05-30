import React from "react"

export default function App() {
    const [state, setState] = React.useState(0)

    /**
     * Challenge: 
     * Add functionality to the minus button
     */
    function add(){
      setState(state+1)
    }

    function subtract(){
      if(state > 0){
      setState(state-1)
      }
      return
    }
    return (
        <main className="container">
            <h1>How many times will Bob say "state" in this section?</h1>
            <div className="counter">
                <button 
                  onClick={subtract}
                className="minus" aria-label="Decrease count">–</button>
                <h2 className="count">{state}</h2>
                <button 
                  onClick={add}
                className="plus" aria-label="Increase count">+</button>
            </div>
        </main>
    )
}
