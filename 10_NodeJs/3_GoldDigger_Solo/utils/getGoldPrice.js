import { goldPriceEvents } from '../events/goldPriceEvents.js'

let goldPrice = 2000

function updateGoldPrice(){
    const delta = (Math.random() - 0.5) * 4
    goldPrice = Math.max(0, goldPrice + delta)
    const updatedPrice = parseFloat(goldPrice.toFixed(2))
    goldPriceEvents.emit('price-update', updatedPrice)
}

setInterval(updateGoldPrice, 5000)

export function getGoldPrice(){
    return parseFloat(goldPrice.toFixed(2))
}