import React from 'react'
import { IoIosWarning } from "react-icons/io";

function Warning({variant = 'multiline'}) {
  return (
    <div className={`warning-${variant}`}>
        <IoIosWarning /><h3>Attention</h3>
        {variant === 'multiline' && <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.</p>}
    </div>
  )
}

export default Warning