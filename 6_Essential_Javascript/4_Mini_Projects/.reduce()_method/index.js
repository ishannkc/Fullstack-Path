// a method that takes in two parameters in the function, where it works with each element before moving to the next
// when starting off, the first paramter will be the first element, and the second parameter will be the second eleement and so on

const grades = [75, 83, 66, 43, 55, 99, 87, 16, 89, 64, 70, 80, 94, 77, 66, 73]

/*
Challenge
1. Use the .reduce() method to find the total of all of the students grades.
2. Do some simple maths to log out the class average. 
*/


const totalGrades = grades.reduce(function(total, currentElement){//naming convention, total = firstElement, currentElement = secondElement(when starting off)
    return total+currentElement //will be iterated until the end of the array
}) 


console.log(`The class average is ${totalGrades/grades.length}`)