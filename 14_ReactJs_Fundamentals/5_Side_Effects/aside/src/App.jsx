import { useState } from "react"
import WindowTracker from "./components/WindowTracker"
export default function App() {
    /**
     * Challenge:
     * 1. Create state called `show`, default to `true`
     * 2. When the button is clicked, toggle `show`
     * 3. Only display `<WindowTracker>` if `show` is `true`
     */

    const [state, setState] = useState(true)

    function toggleShow(){
        setState(()=> prevState => !prevState)
    }
    
    return (
        <main className="container">
            <button onClick={toggleShow}>
                Toggle WindowTracker
            </button>
            {state &&
                <WindowTracker />
            }
        </main>
    )
}