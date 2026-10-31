## What parameters does useEffect take in?
     1. Effect function that is going to run
     2. Dependency array that determines when its going to run

## When does the useEffect function run?
    - On Mount whenever things update

(Detailed answer)
    If the dependecy array is set to:
        - [] -> Runs on Mount
        - [variable] -> Runs on mount and when variable changes
        - No Array -> Runs on mount and on every state change

## What is the useEffect function's return value?
    the return value is a cleanup function(cleans up any event listerners, any sort of fetch cancellations that we have)
    - WHen the component is about to unmount, it will call that cleanup function which is the return value for the useEffect function