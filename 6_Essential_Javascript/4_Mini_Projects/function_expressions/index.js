// function expressions are not hoisted, (means they are not moved to the top of their scope before execution)
//when a function is assigned to a const
/*
Challenge:
    1. Convert this function declaration to a function expression.
*/

const getTheftAlert = function (numberOfTransactionsHour) {
    if (numberOfTransactionsHour > 5) {
        return `You have made ${numberOfTransactionsHour} transactions 
                in the past hour. We think your card might have been 
                compromised`
    }
}

console.log(getTheftAlert(6))

//inline arrow functions - arrow function within a method

// const distanceTraveledMiles = [267, 345, 234, 190, 299]

// const distanceTraveledKm = distanceTraveledMiles.map(function(distance){
//     return Math.round(distance * 1.6)
// })

// console.log(distanceTraveledKm)

/*
Challenge
1. Refactor this .map method so the inline function is
   an arrow function. 
2. Write the least amount of code possible.
*/


const distanceTraveledMiles = [267, 345, 234, 190, 299]

const distanceTraveledKm = distanceTraveledMiles.map(distance=>
     Math.round(distance * 1.6)
)

console.log(distanceTraveledKm)