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