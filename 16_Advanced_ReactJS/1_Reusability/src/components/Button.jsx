import React from "react"
import {ThemeContext} from "../App"

export default function Button() {
    const value = (React.useContext(ThemeContext)).theme
    const toggle = (React.useContext(ThemeContext)).toggleTheme
    
    return (
        <button className={`${value}-theme`} onClick={toggle}>
            Switch Theme
        </button>
    )
}