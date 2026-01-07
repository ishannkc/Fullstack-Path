//   alternative of if/else (sometimes), and ternary operators can be assigned to a const



const playerGuess = 3
const correctAnswer = 6

/*
Challenge 
1. Refactor the if else statement to use a ternary operator.
*/

// let message = ''
// if (playerGuess === correctAnswer) {
//     message = 'Correct!'
// }
// else {
//     message = 'Wrong!'
// }

const message = playerGuess === correctAnswer ? 'Correct!' : 'Wrong!'

console.log(message)


const playerGuess1 = 6
const correctAnswer1 = 6

/*
Challenge
1. Now improve the functionality of this code by 
   letting the player know if their guess was too high, 
   too low, or exactly right.
*/
                                                                        //else if
const message1 = playerGuess1 === correctAnswer1 ? 'Exactly right!' : playerGuess1 > correctAnswer1 ? 'too high!': 'too low!'

console.log(message)