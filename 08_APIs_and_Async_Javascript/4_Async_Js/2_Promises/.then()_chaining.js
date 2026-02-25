
const promise = fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
const promise2 = promise.then(res => res.json())
console.log(promise2) //will return a promise object
// .then(data => console.log(data))

//so after the fetch , we're generally chaining .then() methods, that is called promise chaining

/**
 * Mini challenge: Figure out what `promise.then()` returns! 
 * Save the result to a variable and log it to the console.
 */