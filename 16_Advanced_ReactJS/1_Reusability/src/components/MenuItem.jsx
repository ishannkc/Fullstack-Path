import React from 'react'

function MenuItem({children, toggle, open}) {
  console.log(toggle, open)
  return (
    <div className="menu-item">
        {children}
    </div>
  )
}

export default MenuItem