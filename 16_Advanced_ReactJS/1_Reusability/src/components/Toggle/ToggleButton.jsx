/**
 * Challenge:
 * 
 * 1. Create a ToggleButton component
 * 2. Receive the `toggle` function from context (2 parts!)
 * 3. Render a div with an onClick that calls `toggle` 
 *    - also renders children
 */

import React, { useContext } from 'react'
import { ToggleContext } from './Toggle'

function ToggleButton({children}) {
    const {toggle} = useContext(ToggleContext)
  return (
    <div onClick={toggle}>{children}</div>
  )
}

export default ToggleButton