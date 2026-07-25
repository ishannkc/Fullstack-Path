import React, { useContext, useEffect } from 'react'
import { ToastContext } from './Toast'
import { FaCircleInfo } from "react-icons/fa6";
import { MdClose } from "react-icons/md";


function Information({children}) {
    const {showActiveToast, setShowActiveToast} = useContext(ToastContext)

    const informationToastMessage = 
    <div className="information-toast-message">
                     <FaCircleInfo/> <h1 className='information-title'>Information</h1>
                     <p>Please read updated information</p>
                      <MdClose className="archive-close" onClick={()=>setShowActiveToast(false)}/>
    </div>

    
  return (
    <div className="information-toast-container">

       {children}

        { showActiveToast === 'information' && informationToastMessage}
    </div>
  )
}

export default Information