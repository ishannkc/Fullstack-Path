const priceDisplay = document.getElementById('price-display')
const connectionStatus = document.getElementById('connection-status')
const investBtn = document.getElementById('invest-btn')
const dialog = document.querySelector('dialog')
const investmentSummary = document.getElementById('investment-summary')

let currentPrice = null

// --- SSE: connect to the gold price stream ---
const eventSource = new EventSource('/gold-price')

eventSource.onmessage = (e) => {
    const { price } = JSON.parse(e.data)
    currentPrice = price
    priceDisplay.textContent = price.toFixed(2)
}

eventSource.onerror = () => {
    connectionStatus.textContent = 'Live Price 🔴'
}

eventSource.onopen = () => {
    connectionStatus.textContent = 'Live Price 🟢'
}

// --- Invest button ---
investBtn.addEventListener('click', (e) => {
    e.preventDefault()
    const amount = parseFloat(document.getElementById('investment-amount').value)

    if (!amount || amount <= 0) return

    if (currentPrice === null) {
        alert('Waiting for live price...')
        return
    }

    const ounces = (amount / currentPrice).toFixed(4)
    investmentSummary.textContent =
        `You just bought ${ounces} ounces (ozt) for £${amount.toFixed(2)}. You will receive documentation shortly.`

    dialog.showModal()
})

dialog.querySelector('button').addEventListener('click', () => {
    dialog.close()
})
