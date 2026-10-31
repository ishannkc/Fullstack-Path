## 1. Difference between virtual DOM and 'real' DOM?
    
 **Virtual DOM** - 1. Can't directly update HTML
                   2. Acts as a copy of the real DOM which can be frequently manipulated and updated without a page refresh.
                   3. More of a pattern than a specific technology.
                   4. Synced with the real DOM with 'react-dom'
 **Real DOM** - 1. Directly updates and manipulates HTML
                2. Creates a new DOM/full repaint if it is updated
                3. An object-based represenation of an HTML document + an interface for manipulating that object

*React* - thing that creates and defines the User Interfaces
*React DOM* - thing that defines how the User Interfaces get added to the document

## 2. Is Virtual DOM same as Shadow DOM?
 No, a Shadow DOM is a browser specific technology and it is not a pattern at all
    whereas a Virtual DOM is a pattern built into React or Vue

    Shadow DOM is used mostly in styling without writing any code