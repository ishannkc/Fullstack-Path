import React from "react"

/**
 * Project planning:
 * 
 * Questions to ask yourself before writing any code:
 * 
 * - What are the main containers of elements I need
 *   in this app?
 * Header, Langugages, Input box component, Alphabet(button elements), Result section
 * 
 * - What values will need to be saved in state vs.
 *   what values can be derived from the state?
 *  Languages values, alphabets will need to besaved in state
 *  result can be dervied from the input state
 * 
 * - How will the user interact with the app? What
 *   events do I need to handle?
 *  user selects the alphabet keys(button elements), if correct goes in the input box, else one of the languages is removed
 *  events such as: handleInput, removeLanguage, handleResult are some events I need to handle
 * 
 */

export default function Hangman() {
    return (
        <main>
            Game goes here
        </main>
    )
}
