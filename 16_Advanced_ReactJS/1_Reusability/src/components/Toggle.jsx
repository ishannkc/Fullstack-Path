/**
 * Challenge:
 * 
 * 1. Create a Toggle component that initializes its own boolean state.
 * 2. Create a function called `toggle` in that component that flips the 
 *    boolean when the function runs.
 * NOTE: Don't worry about rendering anything yet
 */

import React, { useState } from 'react'

function Toggle({children}) {
    const [state, setState] = useState(false)

    function toggle(){
        setState(prevState => !prevState)
    }
  return (
    children
  )
}

export default Toggle