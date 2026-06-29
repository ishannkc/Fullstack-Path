1. In what way are React components meant to be "pure functions"
    if given the same input produces the same output, meaning how many times we re run the function, it will always produce the same result


2. What is a "side effect" in React? What are some examples?
    side effect is any kind of outside system connections(what react cannot control). eg: connecting to a server, getting data from API


3. What is NOT a "side effect" in React? Examples?
    what react can control is not a side effect in react. eg: useState, updating DOM elements


4. When does React run your useEffect function? When does it NOT run
   the effect function?
   React runs the useEffect function at the end of the rendering cycle of the component.
   It doesn't run the effect function, when there is not change in the dependency array


5. How would you explain what the "dependecies array" is?
    dependencies array prevents the useEffect function to run on every single render/re-render.
