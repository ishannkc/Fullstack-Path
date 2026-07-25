import React from 'react'
import { TiTick } from "react-icons/ti";

function Success({variant = 'multiline'}) {
  return (
    <div className={`success-${variant}`}>
        <TiTick /><h3>Congratulations!</h3>
        {variant === 'multiline' &&   <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.</p>}
    </div>
  )
}

export default Success