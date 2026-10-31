# JSX
    - short for JS XML
    - allows to write JS with an HTML-like template syntax (not HTML, not a string)
    - those templates produces elements that represent objects

## Difference between Element and Component?
    Element - something created by JSX as an object
    Component - function that returns an element

 ### Element
    const reactElement = <div>Hello</div>
    const domElement = document.getElementById('root')
    ReactDOM.render(reactElement, domElement)
 ### Component
    function Component(){
        return(
            <div>Hello</div>        )
    }
    const domElement = document.getElementById('root')
    ReactDOM.render(<Component/>, domElement)

## Can you write React without JSX?
    Yes, using React.createElement

        const Component = () => React.createElement('div', null, 'Hello')
        const domElement = document.getElementById('root')
    ReactDOM.render(<Component/>, domElement)