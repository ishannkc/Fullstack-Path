import React, { createContext, useState, useEffect } from "react";
import Success from "./Success";
import Information from "./Information";
import Warning from "./Warning";
import Error from "./Error";

const ToastContext = createContext();
function Toast() {
  const [showActiveToast, setShowActiveToast] = useState(null);

  function handleClick(type) {
    setShowActiveToast(type);
  }

  useEffect(() => {
    if (!showActiveToast) return;

    const timer = setTimeout(() => {
      setShowActiveToast(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [showActiveToast]);

  return (
    <ToastContext.Provider value={{ showActiveToast, setShowActiveToast }}>
      <div className="toast-buttons-grid">
        <Success>
          <button
            className="success-toast-btn"
            onClick={() => handleClick("success")}
          >
            Success
          </button>
        </Success>

        <Information>
          <button
            className="information-toast-btn"
            onClick={() => handleClick("information")}
          >
            Information
          </button>
        </Information>

        <Warning>
          <button
            className="warning-toast-btn"
            onClick={() => handleClick("warning")}
          >
            Warning
          </button>
        </Warning>

        <Error>
          <button
            className="error-toast-btn"
            onClick={() => handleClick("error")}
          >
            Error
          </button>
        </Error>
      </div>
    </ToastContext.Provider>
  );
}

export default Toast;
export { ToastContext };
