// promises has 3 states, pending, fulfilled, rejected

// creating a promise   
fetch('url')// if we get a response from the server, promise has been fulfilled, if error or no response, rejected
    //after fulfilled steps
    .then(res=>res.json())
    .then(data=>console.log(data))


    //so the fetch methods actually returns a 'promise' object, but to access the data and do our doings there, we use the .then() method
const data = fetch('url')

console.log(data) // will log promise

data.then(function(){       //access the 'promise' objects data and do our thing

})