/**
 * Front End Interview Questions: Pass by Value vs Pass by Reference
 * 
 * Q: What is pass by reference and how does it differ from pass by value?
 */


/**
  Pass By Value - directly passing the value and not modifiying the original one
  Primitive data type showcase Pass By Value
 */
const prim = 5;

function add(value) {
    value++;
    
    return value;
}

console.log(add(prim), prim); //-> gives 6,5 as we're passing the value so we create a new primitive 6, and 5 is the original one


/*
    Pass By Reference - passing the reference or memory address of the value which modifies the original one
    Non-Primitve Data Type showcase Pass By Reference
*/
const ref = { count: 5 };

function add2(value) {
    value.count++;
    
    return value.count;
}

console.log(add2(ref), ref.count); // gives 6,6 as we're passing the memory address of the original value 5, so it gets incremented and is modified