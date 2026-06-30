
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
  const newDice = []

  for(let i=0; i<10; i++){
    const rand = Math.ceil[(Math.random()*6)]
    newDice.push(rand)
  }
  return newDice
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