let deckId
const cardsContainer = document.getElementById("cards")
const newDeckBtn = document.getElementById("new-deck")
const drawCardBtn = document.getElementById("draw-cards")
const drawResult = document.getElementById('draw-result')

function handleClick() {
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
        .then(res => res.json())
        .then(data => {
            deckId = data.deck_id
        })
}

newDeckBtn.addEventListener("click", handleClick)

drawCardBtn.addEventListener("click", () => {
    fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
        .then(res => res.json())
        .then(data => {
            cardsContainer.children[0].innerHTML = `
                <img src=${data.cards[0].image} class="card" />
            `
            cardsContainer.children[1].innerHTML = `
                <img src=${data.cards[1].image} class="card" />
            `
            checkCards(data.cards[0].value, data.cards[1].value)
        })
})

function checkCards(card1, card2){
    //cards sorted in order of their rising values
    const cardOptions =  ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'JACK', 'QUEEN', 'KING', 'ACE']
    const card1Index = cardOptions.indexOf(card1) //will give index of the card, so based on that we can calculated
    // eg card1 = 2, and card2 = ACE, so their index will be 0 and 12, so we compare it that way and get the result
    const card2Index = cardOptions.indexOf(card2)

    if(card1Index > card2Index){
        drawResult.textContent = `Computer wins with ${card1}!`
    } else if (card1Index < card2Index){
        drawResult.textContent = `You win with ${card2}!`
    } else{
        drawResult.textContent = `War!`
    }
}
/**
 * Challenge:
 * 
 * Try to determine which of the 2 cards is the "winner" (has higher value)
 * Aces are the card with the highest "score"
 * 
 * Part 2:
 * Instead of logging the winner to the console, 
 * display an `h2` on the screen above the 2 cards 
 * that declares who the winner is.
 * 
 * If card1 is the higher card, display "Computer wins!"
 * If card2 is the higher card, display "You win!"
 * If they're equal, display "War!"
 */