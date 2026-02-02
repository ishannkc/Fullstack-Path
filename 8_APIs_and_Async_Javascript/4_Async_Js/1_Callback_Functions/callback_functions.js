/**
 Challenge: Add a button that, when clicked, gets a new deck of cards from the deckofcards API
 
 URL: https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/
 
 Log the whole response to the console
 */

document.getElementById('get-btn').addEventListener('click', function(){
fetch('https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/')
    .then(res => res.json())
    .then(data => {
        console.log(data)
    })

})

//callback through function expressions
let myFun = function(){
    console.log("Hello")
}
let myFun2 = myFun
    myFun2()

//callback through function declaration
function myFunction(){
    console.log("hllo")
}
let myFunciton2 = myFunction
    myFunciton2()