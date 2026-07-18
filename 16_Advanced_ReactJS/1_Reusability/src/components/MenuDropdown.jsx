import React, { useContext } from "react"
import { MenuContext } from "./Menu"


export default function MenuDropdown({ children }) {
    const {open} = useContext(MenuContext)
    return value     ? (
        <div className="menu-dropdown">
            {children}
        </div>
    ) : null
}