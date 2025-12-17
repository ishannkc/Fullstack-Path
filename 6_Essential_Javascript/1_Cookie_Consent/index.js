/*
Challenge:
1. Take control of the 'modal' div with JavaScript.
2. Swap out our console.log for a line of code
   which will change the CSS 'display' property
   of our modal to 'inline'.
*/

const Modal = document.getElementById('modal')

setTimeout(function(){
    Modal.style.display = 'inline' //using element.style.property, we can control CSS properties in JS
                                    //warning: for css properties with '-' in it, like background-color, JS doesn't accept it so it is replaced by capital case instead of -, backgroundColor 
}, 1500)