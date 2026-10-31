## What is a Fragment?
    - container to hold on different elments
    - heltps to return multiple elements in a component
    - it creates a very empty element that doesn't produce anything in the DOM, but it makes sure that we are returning one individual thing.

## When should you use a class-based component vs a function component?
-> Almost never use class-based components as all the new features that comes to React will be using Function Components.
    - Class based are used (at this time) for error boundaries(catch JS erros, log those erros and display a fallback UI instead of the component crashed)

## What is higher order component(HOC)?
-> HOC is a function that takes in a component and it returns a new component.
    - used for re-using component logic and isn't a React API thing.
    - just a pattern that emerged from React

## What is a Portal?
    - way to render children into a DOM node that exists outside of the DOM hierarchhy of the parent component.
    - can live anywhere in the DOM tree, and most often we see it in UI components like modals

## What are Uncontrolled and Controlled Components?
 - Uncontrolled Components are input values typically some sore of user manipulated component that the user controls and React does not control.
 - Controlled Components are components where we have a given input and React controls it.
    - It controls the state changes happening in it, it can read to those state changes

    