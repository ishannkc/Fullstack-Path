## How do you Pass a value from Parent to Child and from Child to Parent?
    Parent-to-Child --> via. props
        we have a component where we take a value and pass it down via. props

    Child-to-Parent --> Pass a function Prop
        Parent passes a function down to the child via. props and then the child will call that function, and that function being called will be passed up to the parent

## What is Prop-drilling?
    drilling props down a bunch of different Components
    or passinf props via. multiple levels

    To pass from GrandParent(GP) to Child(C)(parent - P)
    First we pass from GP to P, then P to C

## Can you Modify Props?
    No, we can't, they are readOnly because functions pass the props, and function are supposed to be pure Components
        All React Components must act like pure function with respect to their props.
        They always return the same result for the same inputs

    function add(x,y){
        return x+y
    } --> this function always returns the same value if x is let's say 10 and y is 5 -> the result will be always 15 for the same input 10 and 5