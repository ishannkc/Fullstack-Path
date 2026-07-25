import React, { use, useState } from 'react'

function ToolTip({infoText, children, variant}) {
  const [setToolTip, showSetToolTip] = useState(false)
  return (
  <div className="tooltip-container"
  onMouseEnter={()=>showSetToolTip(true)}
  onMouseLeave={()=>showSetToolTip(false)}>
    {children}

    <div className={`tooltip-box tooltip-${variant} ${setToolTip ? 'tooltip-open': 'tooltip-closed'}`}>
      {infoText}
      <div className="arrow"/>
    </div>
   </div>
    
  )
}

export default ToolTip