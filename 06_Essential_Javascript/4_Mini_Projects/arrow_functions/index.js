//arrow functions: super-concise function expressions
// doesn't also need the function keyword

// function speedWarning(speed){
//     return `You are going at ${speed} mph!`
// }

// console.log(speedWarning(40))

/*
Challenge
1. Refactor this function to use an arrow function.
2. Make sure you write the least code possible.
*/

const speedWarning = speed => 
    `You are going at ${speed} mph!`


console.log(speedWarning(40))


const speedWarning2 = (speedlimit,speed) => {
    if(speed>speedlimit){
        console.log("You are going above the speed limit")
    } else
    `You are going at ${speed} mph!`
}

console.log(speedWarning2(30, 40))

/*
Challenge
1. Refactor this function so it only warns drivers 
   who are going over the speed limit.
2. The function now needs to take in two parameters. 
   The first is the speed limit, the second is the 
   driver's actual speed.
*/  