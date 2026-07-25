import React from 'react'
import { FaInfoCircle } from "react-icons/fa";

function Neutral({variant = 'multiline'}) {
  return (
    <div className={`neutral-${variant}`}>
       <FaInfoCircle /> <h3>Update available</h3>
       {variant === 'multiline' && <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.</p>}
    </div>
  )
}

export default Neutral