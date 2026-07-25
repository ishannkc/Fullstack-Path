import React from 'react'
import { HiHomeModern,HiMiniSlash } from "react-icons/hi2";


function WithoutPic() {
  return (
    <div className="nopic-container">
      <HiHomeModern className='nopic-icon' /> <h3>Work<span>cation</span></h3>
      <p>“Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo expedita voluptas culpa sapiente alias molestiae. Numquam corrupti in laborum sed rerum et corporis.”</p>
      <p>May Andersons</p>
      <HiMiniSlash className='slash-icon'/> <p>Workcation, CTO</p>
    </div>

  )
}

export default WithoutPic