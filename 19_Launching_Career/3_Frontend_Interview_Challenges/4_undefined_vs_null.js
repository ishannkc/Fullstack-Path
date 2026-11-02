/**
 * Front End Interview Questions: undefined vs null
 * 
 * Q: What is the difference between undefined and null?
 */

// undefined -> doesn't exist, has no value
// null -> intentional setting of this has yet to have a value

const user1={
    firstName: null
}

const user2= {

}

console.log(user1.firstName) //null as firstName is defined but is yet to have a value
console.log(user2.firstName) // property firstName doesn't exist in user2, so it is undefined