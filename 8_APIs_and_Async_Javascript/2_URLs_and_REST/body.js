// to send a data to a server we use POST and PUT, so body is the outgoing information
// and it needs to be turned into JSON which is done by JSON.stringfy()
// body is an object
fetch("https://apis.scrimba.com/jsonplaceholder/todos", {
    method: "POST",
    body: JSON.stringify({
        title: "Buy Milk",
        completed: false
    })
})
    // checking the data coming back
    .then(res => res.json())
    .then(data => console.log(data))