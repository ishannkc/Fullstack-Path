/**
 * Front End Interview Questions: Promises
 * 
 * Q: What are Promises and why might you use them?
 * 
 * Bonus Resource: https://jsonplaceholder.typicode.com/
 */

/**
 Promises has 3 states
  1. Pending(meaning the promise is an action)
  2. Resolved (means it was successfull)
  3. Error (just blew up)

  promises are used for API call
  - always used for asynchronous actions unless we handle them to be synchronous
 */


//   synchronous function

function getPost(){
    console.log(1)

    //async action
    fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then((data)=> data.json())
    .then((json)=> console.log(2))
    .catch((err)=>console.log(err))

    console.log(3)
}
// the output will be 1,3,2, as the function is intially synchronous, but we have an async action in between so while the server is responding to the request
// it will still perform the synchornous action, so gives 3, this way the code is asyncronous as the code is not executing top to down
getPost()


// using async await, we can handle an asyncronous code to be synchronous

async function getPost1(){
    console.log(1)

    try{
        const res = await ('https://jsonplaceholder.typicode.com/posts/1')
        const json = await res.json()
        console.log(2)
    }catch(err){
        console.error
    }

    console.log(3)
}   

// Here since we are using async await, we are going to await the data and not execute the lower blocks until we get a response back from the server
// so it will log, 1,2,3

//this way the code will be executed in synchronous manner(handling asynchronous code to be synchronous)