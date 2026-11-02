/**
 * Front End Interview Questions: Spread & Rest Operators
 * 
 * Q: What do the spread and rest operators do?
 */

// Spread (...) -> can be used to unwrap an array or objects

const users = ['Dylan', 'Per', 'Dollan'];
const allUsers = ['Olivia', ...users];
console.log(allUsers);

const user = { firstName: 'Dylan', lastName: 'Israel', channel: 'codingtutorials360' };
const defaults = { channel: 'scrimba', ...user };
console.log(defaults); //if any same property name exists in the defaults Obj, the spread operator overrides the value for the same property from user

//can also be used in destructing
const {channel, ...remainder } = defaults;

console.log(remainder)

//Using Rest Operator(...), it helps to pass any no. of arguments if rest operator is set as a parameter
function addNums(...nums){ //recieves a series of numbers and concatenates them into an array of values
    return nums.reduce((total, current) => { return total + current; }, 0)
}

console.log(addNums(1,2,3))
console.log(addNums(1,2))
