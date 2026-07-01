import { useState } from "react";
import Die from "./components/Die";
import {nanoid} from 'nanoid'

export default function App() {
  
    function hold(id){
      // console.log(id)
      setDice(prevDice => prevDice.map(die => (
        die.id === id ? {...die, isHeld: !die.isHeld} 
        : die
      )))
    }
    
    const [dice, setDice] = useState(generateAllNewDice())


    /**
     * Critical thinking time!
     * 
     * We want to indicate to the user that the game is over
     * if (1) all the dice are held, and (2) all the dice have
     * the same value.
     * 
     * How might we do this? Some questions to consider:
     * 
     * 1. Do we need to save a `gameWon` value in state? If so, why?
     *    If not, why not?
     *      No because a simple if statement can solve the problem
     * 
     * 
     * 2. Do we need to create a side effect to synchronize the `gameWon`
     *    value (whether it's in state or not) with the current state of 
     *    the dice?
     *    No as we don't need a gameWon state value
     * 
     * Conclusion:
     *          We can simply get the gameWon values dervied from the condition(s) of the current dice state.
     * 
     * 
     */

    function generateAllNewDice() {
        return new Array(10)
            .fill(0)
            .map(() => ({
                value: Math.ceil(Math.random() * 6),
                isHeld: false,
                id: nanoid()
            }))
    }

    function rollDice() {
        setDice(prevDice => prevDice.map(die => (
          die.isHeld ? die : {...die, value:Math.ceil(Math.random() * 6) }
        )))
    }

    const diceElements = dice.map(dieObj => (
        <Die key={dieObj.id} value={dieObj.value} isHeld={dieObj.isHeld}  getId={()=>hold(dieObj.id)}/>)
    )

    return (
        <main>
          <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
            <div className="dice-container">
                {diceElements}
            </div>
            <button className="roll-dice" onClick={rollDice}>Roll</button>
        </main>
    )
}