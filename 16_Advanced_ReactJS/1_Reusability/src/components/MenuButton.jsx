import React from "react"
import Button from './Button'

export default function MenuButton({ children, toggle,open }) {
    console.log(toggle, open)
    return (
        <Button onClick={toggle}>{children}</Button>
    )
}