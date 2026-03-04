import fs from 'node:fs/promises'
import path from 'node:path'

const LOG_FILE = path.join('purchases.txt')

export async function logPurchase({ amount, price, ounces }) {
    const timestamp = new Date().toISOString()
    const line = `${timestamp}, amount paid: £${amount}, price per Oz: £${price}, gold sold: ${ounces} Oz\n`
    await fs.appendFile(LOG_FILE, line, 'utf-8')
}
