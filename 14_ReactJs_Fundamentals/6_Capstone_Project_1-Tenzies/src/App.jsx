
import Die from "./components/Die";

/**
 * Challenge:
 * 
 * Write a function (generateAllNewDice) that returns an array 
 * of 10 random numbers between 1-6 inclusive.
 * 
 * Log the array of numbers to the console for now
 */

function generateAllNewDice(){
  return new Array(10)
        .fill(0)
        .map(()=> Math.ceil(Math.random()*6))
}
console.log(generateAllNewDice())
export default function App() {
    return <main>
      <div className="dice-container">
        <Die value={1}/>
        <Die value={1}/>
        <Die value={1}/>
        <Die value={1}/>
        <Die value={1}/>
        <Die value={1}/>
        <Die value={1}/>
        <Die value={1}/>
        <Die value={1}/>
        <Die value={1}/>
      </div>

    </main>
}