import type { JSX } from "react/jsx-runtime"

type DieProps = {
    isHeld:boolean
    value:number
    hold: ()=>void
}


export default function Die({isHeld,hold, value }:DieProps) :JSX.Element{
    const styles = {
        backgroundColor: isHeld ? "#59E391" : "white"
    }
    
    return (
        <button 
            style={styles}
            onClick={hold}
            aria-pressed={isHeld}
            aria-label={`Die with value ${value}, 
            ${isHeld ? "held" : "not held"}`}
        >{value}</button>
    )
}