let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")

// 1. Save a key-value pair in localStorage
// 2. Refresh the page. Get the value and log it to the console
// 3. Clear localStorage

// HINTS:
// localStorage.setItem(key, value)
// localStorage.getItem(key)
// localStorage.clear()
// PS: both key and value need to be strings

// localStorage.setItem('myLeads', "ishan.com")
//above we setItem the item and comment it out so that js has no access to this line, but when we do getItem we can still access that value due to localStorage
console.log(localStorage.getItem('myLeads')) //both key and value needs to be in string format for localStorage
localStorage.clear()
//localStorage helps to store strings in a local Storage where you can access that value even it is no longer written in the codebase, but needs to be set first
// eg, used when data needs to be there after a page is refreshed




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