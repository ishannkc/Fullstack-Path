import React from "react"

export default function App() {
    const [state, setState] = React.useState(0)
/**
     * Note: if you ever need the old value of state
     * to help you determine the new value of state,
     * you should pass a callback function to your
     * state setter function instead of using
     * state directly. This callback function will
     * receive the old value of state as its parameter,
     * which you can then use to determine your new
     * value of state.
     */
    
    function add(){
      setState(prevState =>{
        return prevState+1
      })
    }
 // Challenge: update `substract` to use a callback function
    function subtract(){
      if(state>0){
        setState(prevState => {
          return prevState-1
        })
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
