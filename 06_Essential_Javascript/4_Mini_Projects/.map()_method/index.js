// method of iterating over array, which also gives us a new array

import { playlistArr } from '/playlist.js'

/*
Challenge
1. Refactor the code below to use .map() 
   instead of the for loop.
   ⚠️ Don't worry about the commas for now.
*/

const playlistHtml = playlistArr.map(function(playlist){
    return `
                <section class="card">
    <div class="card-start">
        <img src="/images/${playlist.albumArt}">
    </div>
        <div class="card-mid">
            <h4 class="card-title">${playlist.title}</h4>
            <p class="card-artist">${playlist.artist}</p>
        </div>
    <div class="card-end">
        <p class="card-menu">...</p>
    </div> </section>
    `
})

document.getElementById('container').innerHTML = playlistHtml


//.map vs .ForEach() = .forEach() method doesn't create a new array, so we have to manually create and push it and also direct chaining doesn't work
                        // so chaining only works when we control the html element
                                
            // document.getElementById('container').innerHTML = playlistHtml.join(' ') (works)

//             let playlistHtml = []    - manual array creation
//             playlistArr.forEach(function(playlist){
//             playlistHtml +=  `
//                 <section class="card">
//     <div class="card-start">
//         <img src="/images/${playlist.albumArt}">
//     </div>
//         <div class="card-mid">
//             <h4 class="card-title">${playlist.title}</h4>
//             <p class="card-artist">${playlist.artist}</p>
//         </div>
//     <div class="card-end">
//         <p class="card-menu">...</p>
//     </div> </section>
//     `
// }).join(' ') - direct chaining, so doesn't work
                        


// Syntax:
//     // const newArray = oldArray.map(function(functionname){
//     //     return (functioname + code)
//     // })