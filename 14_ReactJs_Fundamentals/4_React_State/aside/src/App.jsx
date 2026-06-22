import React from "react"
import padsData from "../components/pads"
import Pad from "../components/Pad"

export default function App() {
    const [pads, setPads] = React.useState(padsData)

    const buttonElements = pads.map(pad => (
        <Pad 
            state = {pad.on}
            key= {pad.id}
            color={pad.color}
            />
    ))
    

    return (
        <main>
            <div className="pad-container">
                {buttonElements}
            </div>
        </main>
    )
}
