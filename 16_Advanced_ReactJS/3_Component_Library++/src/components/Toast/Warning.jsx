import React, { useContext, useEffect } from 'react'
import { ToastContext } from './Toast'
import { CiCircleAlert } from "react-icons/ci";
import { MdClose } from "react-icons/md";


function Warning({children}) {
    const {showActiveToast, setShowActiveToast} = useContext(ToastContext)

    const warningToastMessage = 
    <div className="warning-toast-message">
                     <CiCircleAlert /> <h1 className='warning-title'>Warning</h1>
                     <p>A network error was detected</p>
                     <MdClose className="archive-close" onClick={()=>setShowActiveToast(false)}/>
    </div>

    
  return (
    <div className="warning-toast-container">

       {children}

        { showActiveToast  === 'warning' && warningToastMessage}
    </div>
  )
}

export default Warning