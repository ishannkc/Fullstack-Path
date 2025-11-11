let myLeads = `["www.awesomelead.com"]`

// 1. Turn the myLeads string into an array
// 2. Push a new value to the array
// 3. Turn the array into a string again
// 4. Console.log the string using typeof to verify that it's a string


//since localStoage only saves strings, using JSON.parse(variable), converts strings to array and JSON.stringfy(variable) turns array to strings
myLeads = JSON.parse(myLeads)//when using JSON.parse or JSON.stringfy, it needs to be assigned to a variable
myLeads.push("hello.com")
myLeads = JSON.stringify(myLeads)
console.log(typeof myLeads) //typeof shows which datatype the variable is of


const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")

inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    inputEl.value = ""
    renderLeads()
})

function renderLeads() {
    let listItems = ""
    for (let i = 0; i < myLeads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${myLeads[i]}'>
                    ${myLeads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems  
}



//about json
//json = javascript object notation
//way for developers to store and send data from the server to the clients(browser)
//the client will primarily read the manifest.json file and then perform the action part