// makes asynchronous act as synchronous
/*
async goes before the function, 
await goes before a method/function that returns a promise
*/

//async and await on war game 

    let deckId
    let computerPoints = 0
    let myPoints = 0

    const cardsContainer = document.getElementById("cards")
    const newDeckBtn = document.getElementById("new-deck")
    const drawCardBtn = document.getElementById("draw-cards")
    const drawResult = document.getElementById('draw-result')
    const cardsRemainingList = document.getElementById('cards-remaining')
    const computerScore = document.getElementById('computer-score')
    const myScore = document.getElementById('my-score')

async  function handleClick() {
   const res =   await  fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/") //fetch returns a promise so await, the response saved to res, and done res.json() as usual
   //will not need .then() as await makes it easier
   const data = await res.json() //passing values 
            // .then(res => res.json())
             cardsRemaining(data.remaining)
                deckId = data.deck_id
            // .then(data => {
                cardsRemaining(data.remaining)
                deckId = data.deck_id
            // })
    }

    newDeckBtn.addEventListener("click", handleClick)

    function cardsRemaining(remaining){
        cardsRemainingList.textContent = `Cards Remaining: ${remaining}`

        if(remaining === 0){
            drawCardBtn.disabled = true
            if(myPoints > computerPoints){
                drawResult.textContent = `You Won the Game!`
            } else if(computerPoints > myPoints){
                drawResult.textContent = `Computer Won the Game!`
            } else{
                drawResult.textContent = `WAR!`
            }
        }
    }

    drawCardBtn.addEventListener("click", async () => {
    const res = await  fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
    const data = await res.json()
            // .then(res => res.json())
            // .then(data => {
                console.log(data)

                cardsRemaining(data.remaining)

                computerScore.textContent = `Score: ${computerPoints}`
                myScore.textContent = `Score: ${myPoints}`


                cardsContainer.children[0].innerHTML = `
                    <img src=${data.cards[0].image} class="card" />
                `
                cardsContainer.children[1].innerHTML = `
                    <img src=${data.cards[1].image} class="card" />
                `
                checkCards(data.cards[0].value, data.cards[1].value)
            // })
    })

    function checkCards(card1, card2){

        const cardOptions =  ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'JACK', 'QUEEN', 'KING', 'ACE']
        const card1Index = cardOptions.indexOf(card1) 
        const card2Index = cardOptions.indexOf(card2)

        if(card1Index > card2Index){
            drawResult.textContent = `Computer wins with ${card1}!`
            computerPoints++
            computerScore.textContent = `Score: ${computerPoints}`
        } else if (card1Index < card2Index){
            drawResult.textContent = `You win with ${card2}!`
            myPoints++
            myScore.textContent = `Score: ${myPoints}`
        } else{
            drawResult.textContent = `War!`
        }
    }
