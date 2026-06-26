    import { useState } from "react"

    export default function Pad(props) {
    const [padState, setPadState] = useState(props.on)

       
        return (
            <button 
                onClick={()=> props.toggle(props.id)}
                style={{backgroundColor: props.color}}
                className={padState ? "on" : undefined}
            ></button>
        )
    }