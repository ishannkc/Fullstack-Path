## Difference between Props and State?
    Both hold information of what is going to be rendered
 Props -> get passed from one component to another(parent to child usually)
 State -> managed within the component, other components cannot access it unless it is passed through props
            (it is completely scoped and local to a given component)

## Diff. between State in Class Component and State in Function Component
    State in Class Component -> something that is attached to a class object, that persists in an object
    State in Function Component -> something that is called multiple times(every single time state changes)

## What is a Component Lifecycle?
 Three main parts
    1. Mounting 
            - render, componentDidMount (functions)
    2. Updating
            - render, componentDidUpdate (functions)
    3. UnMounting
            - componentWillUnmount (functions)
        These functions uses Class Based Components but it is better to stick with Function Based Components

## How do you update the lifecyle in Function Based Components?
    Using useEffect hook from React