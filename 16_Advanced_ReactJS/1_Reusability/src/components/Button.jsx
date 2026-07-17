import React from "react"

export default function Button({children, size,className,variant, ...rest}) {
   /**
     * Challenge: 
     * 
     * Accept a `variant` prop and style the Button component
     * accordingly. The values can be `success`, `warning`, or `danger`. 
     * Check the Figma design for the specific colors to be used for each
     * variant.
     */
    
    let sizeClass
    if (size === "sm") sizeClass = `button-small`
    if (size === "lg") sizeClass = "button-large"

    if(variant==='success') className = 'button-success'
    if(variant==='warning') className = 'button-warning'
    if(variant==='danger') className = 'button-danger'
    
    return (
        <button className={`${sizeClass} ${className}`}>
            {children}
        </button>
    )
}