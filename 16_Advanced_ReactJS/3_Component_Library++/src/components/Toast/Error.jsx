import React, { useContext, useEffect } from 'react'
import { ToastContext } from './Toast'
import { RxCrossCircled } from "react-icons/rx";
import { MdClose } from "react-icons/md";


function Error({children}) {
    const {showActiveToast, setShowActiveToast} = useContext(ToastContext)

    const errorToastMessage = 
    <div className="error-toast-message">
                     <RxCrossCircled /> <h1 className='error-title'>Error</h1>
                     <p>Please re-save your work again</p>
                     <MdClose className="archive-close" onClick={()=>setShowActiveToast(false)}/>
    </div>

    
  return (
    <div className="error-toast-container">

       {children}

        { showActiveToast === 'error' && errorToastMessage}
    </div>
  )
}

export default Error