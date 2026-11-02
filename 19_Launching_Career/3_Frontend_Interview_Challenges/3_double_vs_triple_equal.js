/**
* Front End Interview Questions: == vs ===
* 
* Q: How does == vs === differ?
*/

// == - compares the value
// === -compares the value and type

const val1 = 5
const val2 = '5'

console.log(val1 == val2) //is true as val1 has value 5 and val2 is of string type but has value 5
console.log(val1 === val2) //if false as val1 is type number and val2 is type string