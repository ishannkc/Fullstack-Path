We talk a lot about "rendering" in React, but oftentimes we lump together
the 3 phases of the rendering process. Understanding the distinction
between these phases can help us in determining a good strategy for
improving the performance of our React apps.


1. What are the 3 phases of the rendering process called in React?
    1. Rendering Phase 
    2. Reconciliation Phase
    3. Commit to DOM Phase


2. What happens in the 1st phase?
    1. React calls again all the components and its sub-components, any functions, calculations, side effects are re-run and a new virtual DOM is created.


3. What happens in the 2nd phase?
    2. React runs its 'diffing algorithm' from where it compares the previous virtual DOM to the newly created one to detect in which components/sub-components the changes has occured.


4. What happens in the 3rd phase?
    3. React makes changes to the actual DOM based on what it determined from the Reconciliation Phase
