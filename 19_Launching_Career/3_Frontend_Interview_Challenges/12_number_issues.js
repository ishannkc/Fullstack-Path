/**
 * Front End Interview Questions: Number Issues
 * 
 * Q: What are some issues with numbers in JavaScript you may have to protect against?
 */

// when dealing with certain combinations of decimal number that will cause can issue

console.log(0.2 + 0.1); //gives 0.30000000000000004, this is because of how the numbers work with binary values in the background

//can fix it using precise value, toFixed() keeping precise no. of decimal points we want
// as wehn working with heavy sensitive data, money, where we want things to be exact and precise, we can have massive issues, so it better to have the precision