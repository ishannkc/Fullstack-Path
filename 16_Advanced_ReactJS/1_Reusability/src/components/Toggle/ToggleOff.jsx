import React, { useContext } from 'react'
import { ToggleContext } from './Toggle'
import { BsStar, BsStarFill } from "react-icons/bs"

function ToggleOff({children}) {
    const{on} = useContext(ToggleContext)
  return (
    !on ? <BsStar className="star " /> :
    null            
  )
}

export default ToggleOff