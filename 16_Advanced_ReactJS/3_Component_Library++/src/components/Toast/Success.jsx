import React, { useContext, useEffect } from 'react'
import { ToastContext } from './Toast'
import { CiCircleCheck } from "react-icons/ci";
import { MdClose } from "react-icons/md";



function Success({children}) {
    const {showActiveToast, setShowActiveToast} = useContext(ToastContext)

    const successToastMessage = 
    <div className="success-toast-message">
                     <CiCircleCheck /> <h1 className='success-title'>Success</h1>
                     <p>Your work has been saved</p>
                     <MdClose className="archive-close" onClick={()=>setShowActiveToast(false)}/>
    </div>

    
  return (
    <div className="success-toast-container">

       {children}

        { showActiveToast === 'success' && successToastMessage}
    </div>
  )
}

export default Success