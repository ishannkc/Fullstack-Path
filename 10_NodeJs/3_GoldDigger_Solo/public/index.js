const priceDisplay = document.getElementById('price-display')
const connectionStatus = document.getElementById('connection-status')
const investBtn = document.getElementById('invest-btn')
const dialog = document.querySelector('dialog')
const investmentSummary = document.getElementById('investment-summary')

let currentPrice = null
let pendingPurchase = null  // holds { amount, price, ounces } until the user confirms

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

// --- Invest button: show summary dialog ---
investBtn.addEventListener('click', (e) => {
    e.preventDefault()
    const amount = parseFloat(document.getElementById('investment-amount').value)

    if (!amount || amount <= 0) return

    if (currentPrice === null) {
        alert('Waiting for live price...')
        return
    }

    const ounces = (amount / currentPrice).toFixed(4)
    const price = currentPrice.toFixed(2)

    pendingPurchase = { amount: amount.toFixed(2), price, ounces }

    investmentSummary.textContent =
        `You bought ${ounces} ounces (ozt) for £${amount.toFixed(2)}. The sale has executed and we're preparing your documentation.`

    dialog.showModal()
})

// --- OK button: close dialog and log the purchase ---
dialog.querySelector('button').addEventListener('click', async () => {
    dialog.close()

    if (!pendingPurchase) return

    try {
        await fetch('/purchase', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pendingPurchase),
        })
    } catch (err) {
        console.error('Failed to log purchase:', err)
    } finally {
        pendingPurchase = null
    }
})

