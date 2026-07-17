    import React from "react"

    export default function MenuDropdown({ children, open,toggle }) {
        console.log(toggle, open)
         /** Discovery Challenge:
     * Make it so the children of MenuDropdown also have
     * access to toggle and open.
     */
        return (
            open &&  (
        <div className="menu-dropdown">
                {React.Children.map(children, (child)=>{
                    return React.cloneElement(child, {
                        open, toggle
                    })
                })}
            </div>
            )
        )
    }