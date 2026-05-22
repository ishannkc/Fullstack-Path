1. Where does React put all of the elements I create in JSX when I 
   call `root.render()`?

   puts it on the id of the respective div



2. What would show up in my console if I were to run this line of code:
```
console.log(<h1>Hello world!</h1>)
```
    it will give the property of each element inside the parenthesis

3. What's wrong with this code:
```
root.render(
    <h1>Hi there</h1>
    <p>This is my website!</p>
)
```
cannot have multiple parent elements

4. What does it mean for something to be "declarative" instead of "imperative"?
handles the tedious task which is more complex and takes a lot of time

5. What does it mean for something to be "composable"?
can be composed again and again, encapsulates code


1. What is a React component?
    encapsulated function which includes some code

2. What's wrong with this code?
```
function myComponent() {
    return (
        <small>I'm tiny text!</small>
    )
}
```
the component name should be in Pasal Case

3. What's wrong with this code?
```
function Header() {
    return (
        <header>
            <img src="./react-logo.png" width="40px" alt="React logo" />
        </header>
    )
}

root.render(Header())
```
the method of calling the componet is in angular brackets <Header/>