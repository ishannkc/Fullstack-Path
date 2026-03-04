import { goldPriceEvents } from '../events/goldPriceEvents.js'
import { getGoldPrice } from '../utils/getGoldPrice.js'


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
