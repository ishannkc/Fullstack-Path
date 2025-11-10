let myLeads = []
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
        // Refactor the code below to use a template string
        //listItems += "<li><a target='_blank' href='" + myLeads[i] + "'>" + myLeads[i] + "</a></li>"

        //template strings/literals helps to modify the code in a more simple way by
        //          -removing the "" used to specify html elements
                   // - using ${ } to just to connect with the js variables
                    //- just by the use of ` `
                    // a single line of code can also be formatted/written in different lines so that humans can parse/understand it better
        listItems += `
                        <li> <a target = '_blank' href = '${myLeads[i]}' > 
                        ${myLeads[i]} 
                        </a> </li>
                        `
    }
    ulEl.innerHTML = listItems  
}

//about json
//json = javascript object notation
//way for developers to store and send data from the server to the clients(browser)
//the client will primarily read the manifest.json file and then perform the action part