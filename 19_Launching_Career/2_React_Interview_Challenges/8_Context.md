## What is the difference between the Context API and Props Drilling?
    - Props drilling is for explicitly stating props and values that a given child component can get.
     - passing props from components to components
        cons: props can be manipulated at any level
    
    - Context API implicitly states what values a given child component can have.
        - define something at the top level and put values in at the top level and anything inside of the component tree(children upon children) has access to those values
        cons: can have unnecessary re-renders

## When shouldn't you use Context API?
- Shouldn't overuse Context API
    --> I would only put what's absolutely necessary at the top level of my application with Context. Everything else, I would make more Context APIs if they need to be shared otherwise props are perfectly good way of sharing different state variables and refs.
    - useful for authentcation of website themes(for something that needs to be shared across an application tree)