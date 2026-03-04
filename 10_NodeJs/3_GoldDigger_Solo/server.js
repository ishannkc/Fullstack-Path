import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
import { handleGoldPrice } from './handlers/routeHandlers.js'

const PORT = 8000

const __dirname = import.meta.dirname

const server = http.createServer(async(req, res)=>{
    if(req.url === '/gold-price' && req.method === 'GET'){
        return handleGoldPrice(req,res)
    }
    await serveStatic(req, res, __dirname)

})

server.listen(PORT, ()=>console.log(`Server running on port: http://localhost:${PORT}`))