import React, { useContext } from 'react'
import { ToggleContext } from './Toggle'
import { BsStar, BsStarFill } from "react-icons/bs"

function ToggleOn({children}) {
    const {on} = useContext(ToggleContext)
  return (
    on ? <BsStarFill className="star filled" /> :
       null
  )
}

export default ToggleOn