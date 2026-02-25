// document.getElementById("count-el").innerText = 5

// change the count-el in the HTML to reflect the new count

//camelCase
let countEl = document.getElementById("count-el")
//document.getElementById gets the elements from the html file by its particular id, the argument passed in this function is the patricular id which is count-el in this case

console.log(countEl)
//we will get the whole document of the element through the countEl variable, "<h2 id="count-el">0</h2>"

let count = 0
function increment(){
    count++
    countEl.innerText = count //for displaying, as count will be incremented
}

// DOM - Document Object Model
// how you use js to modify a website

// Document - represents the whole html document, document is of datatype object
// object - learning
// Model - modular representation of the html elements
// eg: <h2 id="count-el">0</h2>  = real thing  
//     let countEl = document.getElementById("count-el") = model

// 1. Create a function, save(), which logs out the count when it's called


let saveEl = document.getElementById("save-el")
function save(){
    let countDash = count + " - "
    saveEl.textContent += countDash // += so the previous entries do not get overwritten
    //used textcontent as it includes all the spaces whereas innerText doesn't count the post spaces after the strings
    

    //re-setting the count
    count = 0
    countEl.innerText = 0
}