let homeEL = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")

let homeCount = 0
let guestCount = 0

function incrementHome(points){
    if (points == 1){
        homeCount++
    } else if (points == 2){
        homeCount+=2
    } else if (points == 3){
        homeCount+=3
    }
    homeEL.textContent = homeCount
}

function incrementGuest(points){
    if (points == 1){
        guestCount++
    } else if (points == 2){
        guestCount+=2
    } else if (points == 3){
        guestCount+=3
    }
    guestEl.textContent = guestCount
}

function resetScore(){
    homeCount = 0
    guestCount = 0

    homeEL.textContent = homeCount
    guestEl.textContent = guestCount
}