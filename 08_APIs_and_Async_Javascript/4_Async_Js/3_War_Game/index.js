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

    /**
     * Challenge:
     * 
     * Display the final winner in the header at the top by
     * replacing the text of the h2.
     */
    function handleClick() {
        fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
            .then(res => res.json())
            .then(data => {
                cardsRemaining(data.remaining)
                deckId = data.deck_id
            })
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

    drawCardBtn.addEventListener("click", () => {
        fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
            .then(res => res.json())
            .then(data => {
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
