import React from 'react'
import { IoIosWarning } from "react-icons/io";


function Error({variant = 'multiline'}) {
  return (
    <div className={`error-${variant}`}>
      <IoIosWarning />  <h3>There is a problem with your application</h3>
      { variant === 'multiline' && (
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.</p>)
      }
    </div>
  )
}

export default Error