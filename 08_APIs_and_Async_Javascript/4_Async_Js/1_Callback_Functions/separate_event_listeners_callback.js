/**
 * Challenge: Define our anonymous callback function as a separate function, then
 * pass it as the 2nd parameter to our `addEventListener`
 */
                                                            //calling the function without function call, so that it is only called when click event is occured
document.getElementById("new-deck").addEventListener("click", fetchUrl )

function fetchUrl(){
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
        .then(res => res.json())
        .then(data => console.log(data))
}
