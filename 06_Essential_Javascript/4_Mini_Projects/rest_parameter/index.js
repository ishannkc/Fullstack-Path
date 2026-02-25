// catching rest of the arguments
// will catch the arguments that do not explicity match the exisiting parameter

function getLabelsHtml(text, sender, ...staffNames) { //...names is the rest parameter, that will catch the remaining arguments being passed
/*
Challenge:
1. Add parameters.
2. Update the HTML template where you 
   see **NAME**.
3. Return HTML template for each label.
*/



    const getLabel = staffNames.map(staffName =>
        `<div class="label-card">
            <p>Dear ${staffName.name} </p>
            <p>${text}</p>
            <p>Best wishes,</p>
            <p>${sender}</p>
        </div>`
    ).join(' ')

    return getLabel

        

}  

const text = 'Thank you for all your hard work throughout the year! 🙏🎁'
const sender = 'Tom'

document.getElementById('labels-container').innerHTML = getLabelsHtml(
    text, 
    sender, 
    {name: 'Sally'}, 
    {name: 'Mike'}, 
    {name: 'Rob'}, 
    {name: 'Harriet'}
    ) 

