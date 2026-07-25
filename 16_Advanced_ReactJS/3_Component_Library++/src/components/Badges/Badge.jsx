import React from 'react'

function Badge() {

const colors = ['Gray', 'Red', 'Yellow', 'Green', 'Blue', 'Indigo', 'Purple', 'Pink']

  return (
    <div className="badges">
     <p className="row-label">Square</p>
        {  
            colors.map((color)=>{
                
                return (
                    
                    <div className={`${color}-Square-btn`} key={color}>
                        <p>Badge</p>
                        </div>
                        
                )
            })
        }
         <p className="row-label">Pill</p>
        {
            colors.map((color)=>{
                return (
                    <div className={`${color}-Pill-btn`} key={color}><p>Badge</p></div>
                )
            })
        }
                
    </div>
    
  )
}

export default Badge