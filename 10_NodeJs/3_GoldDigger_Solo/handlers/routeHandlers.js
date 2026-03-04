import { goldPriceEvents } from '../events/goldPriceEvents.js'
import { getGoldPrice } from '../utils/getGoldPrice.js'
import { parseJSONBody } from '../utils/parseJSONbody.js'
import { logPurchase } from '../utils/logPurchase.js'
import { sendResponse } from '../utils/sendResponse.js'


export function handleGoldPrice(req, res){
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')

    // Send the current price immediately so the client doesn't have to wait
    res.write(
        `data: ${JSON.stringify({
            event: 'price-update',
            price: getGoldPrice(),
        })}\n\n`
    )

    function onPriceUpdate(price){
        res.write(
            `data: ${JSON.stringify({
                event: 'price-update',
                price,
            })}\n\n`
        )
    }

    goldPriceEvents.on('price-update', onPriceUpdate)

    req.on('close', ()=>{
        goldPriceEvents.off('price-update', onPriceUpdate)
    })
}

export async function handlePurchase(req, res) {
    try {
        const { amount, price, ounces } = await parseJSONBody(req)
        await logPurchase({ amount, price, ounces })
        sendResponse(res, 201, 'application/json', JSON.stringify({ success: true }))
    } catch (err) {
        sendResponse(res, 400, 'application/json', JSON.stringify({ error: err.message }))
    }
}
