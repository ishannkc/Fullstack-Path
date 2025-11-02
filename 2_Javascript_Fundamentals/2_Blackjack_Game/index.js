// 1. Create two variables, firstCard and secondCard. 
// Set their values to a random number between 2-11

// 2. Create a variable, sum, and set it to the sum of the two cards

let firstCard = 2
let secondCard = 7

let sum = firstCard+secondCard
console.log(sum)

// Check if the person is old enough to enter the nightclub (21)
// Log a suitable message to the console in both cases

let age = 22

// if less than 21 -> "You can not enter the club!"
// else            -> "Welcome!"


if(age<21){
    console.log("You cannot enter the club!")
}else{
    console.log("Welcome!")
}

// Check if the person is elegible for a birthday card from the King! (100)

let agee = 100

// if less than 100    -> "Not elegible"
// else if exactly 100 -> "Here is your birthday card from the King!"
// else                -> "Not elegible, you have already gotten one"

if(agee<100){
    console.log("Not elegible")
} else if(agee == 100){
    console.log("Here is your birthday card from the King!")
} else{
    console.log("Not elegible, you have already gotten one")
}