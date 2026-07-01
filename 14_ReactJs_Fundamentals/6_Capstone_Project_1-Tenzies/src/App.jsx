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

    /**
     * Challenge: Update the `rollDice` function to not just roll
     * all new dice, but instead to look through the existing dice
     * to NOT role any that are being `held`.
     * 
     * Hint: this will look relatively similiar to the `hold`
     * function below. When we're "rolling" a die, we're really
     * just updating the `value` property of the die object.
     */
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