import React, { useContext } from 'react'
import { PageContext } from '../../App'

function Badge() {
const {page, setPage} = useContext(PageContext)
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
                    <button className="home-btn" onClick={()=>setPage('Home')}>Home</button>
    </div>
    
  )
}

export default Badge