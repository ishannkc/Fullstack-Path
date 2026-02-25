import http from 'node:http'
import { getDataFromDB } from './database/db.js'

const PORT = 8000

const server = http.createServer(async (req, res) => {
  const destinations = await getDataFromDB()

  if (req.url === '/api' && req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json')
    res.statusCode = 200
    res.end(JSON.stringify(destinations))
  } else if ( req.url.startsWith('/api/continent') && req.method === 'GET') {
  /*
  Challenge:
  1. Check if the url starts with “/api/continent”.
    (Is there a JS method that allows you to check what a string starts with?)

  2. If it does, serve only items from that continent.
    (How can you get to what comes after the final slash?)
    (What method can you use to filter data?)
  */
        const continent = req.url.split('/').pop() //split the string on slashes and get the last element after /api/contient/(this one)
        // console.log(continent)

        const filteredData = destinations.filter((destination)=>{
           return destination.continent.toLowerCase() === continent.toLowerCase()
        })
        res.setHeader('Content-Type', 'application/json')
        res.statusCode = 200
        res.end(JSON.stringify(filteredData))

    } else {
    res.setHeader('Content-Type', 'application/json')
    res.statusCode = 404
    res.end(JSON.stringify({
      error: "not found",
      message: "The requested route does not exist"
    })
    )
  }
})

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`))
