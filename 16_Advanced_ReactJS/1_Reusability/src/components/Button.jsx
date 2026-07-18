import React, { useContext } from "react"
import { ThemeContext } from "../App"

export default function Button() {
    /**
     * Challenge part 2:
     * Do the same with the Button component :) Only worry
     * about changing the className, don't worry about getting
     * the button click to work just yet.
     */
    const value = useContext(ThemeContext)
    return (
        <button className={`${value}-theme`}>
            Switch Theme
        </button>
    )
}