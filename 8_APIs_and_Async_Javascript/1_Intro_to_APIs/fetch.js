/**
Challenge:

1. Google for "how to use fetch with json"
2. Should find a top result from MDN
3. MANUALLY copy over the fetch, but using the URL below 👇
    https://dog.ceo/api/breeds/image/random
*/

fetch("https://dog.ceo/api/breeds/image/random") //fetch gets the image using GET method
    .then(response => response.json()) //using .then asyc js method, we get the response(passing response as a parameter) from response.json, and response.json() converts the json file into js
    .then(data => {
        console.log(data) //logging out the data, where we observe, data is an object and which has a message property
        //using DOM manipulation, we render out the image
        document.getElementById('image').innerHTML = `
         <img src = "${data.message}>"
         `
    })