let largeCountries = ["Tuvalu","India","USA","Indonesia","Monaco"]

// You need to help me fixup the largeCountries array so that 
// China and Pakistan are added back into their respective places

// Use push() & pop() and their counterparts unshift() & shift()
// Google how to use unshift() and shift()

largeCountries.pop()
largeCountries.push("Pakistan")
//push and pop adds and removes item at the end of the array
//unshift and shift adds and removes item at the beginning of the array
largeCountries.shift()
largeCountries.unshift("China")

console.log(largeCountries)