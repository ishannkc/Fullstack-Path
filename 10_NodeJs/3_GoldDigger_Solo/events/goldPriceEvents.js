import { EventEmitter } from 'node:events'

/*
  A shared EventEmitter instance for gold price changes.
  - 'getGoldPrice.js' emits 'price-update' every 5 seconds.
  - 'routeHandlers.js' listens for 'price-update' and streams
    the new price to connected SSE clients.
*/

export const goldPriceEvents = new EventEmitter()
