import React from 'react'

function Home({setPage}) {
    const components = ['Badges', 'Banners', 'Cards', 'Testimonials', 'Toast', 'ToolTip']


    function redirectPage(component){
        setPage(component)
    }

  return (
    <>
    <h1>Component Library ++</h1>
        
    <div className="grid-row">
  {components.slice(0, 3).map((component) => (
    <div className="button" key={component}>
      <button onClick={() => redirectPage(component)}>{component}</button>
    </div>
  ))}
</div>
<div className="grid-row">
  {components.slice(3).map((component) => (
    <div className="button" key={component}>
      <button onClick={() => redirectPage(component)}>{component}</button>
    </div>
  ))}
</div>
</>
    
  )
}

export default Home