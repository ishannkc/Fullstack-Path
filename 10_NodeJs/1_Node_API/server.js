import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJSONResponse } from './utils/sendJSONResponse.js'
import { getDataByPathParams } from './utils/getDataByPathParams.js'
import { getDataByQueryParams } from './utils/getDataByQueryParams.js'

const PORT = 8000

const server = http.createServer(async (req, res) => {
  const destinations = await getDataFromDB()


/*
  Challenge:
  1. Complete the two lines of code below.
     hint.md for help!
*/
                            //endpoints //baseURL
    const urlObj = new URL(req.url, `http://${req.headers.host}`)
    // console.log(urlObj)

    const queryObj = Object.fromEntries(urlObj.searchParams)
    console.log(queryObj)

    //for query: ?name=ishan&age=20
    // { name: 'ishan', age: '20' }

  if (urlObj.pathname === '/api' && req.method === 'GET') { //after building the construcotr, urlObj.pathname is also req.url
    let filteredData = getDataByQueryParams(destinations, queryObj) //queryObj has our queryParams

    /*
Challenge:

  1. Update filteredData so it holds only the objects the client wants 
     based on query params. If the client doesn’t use any query params, 
     serve all of the data.
     The query params we are accepting are:
     'country', 'continent', and 'is_open_to_public'.

     Keep our code tidy by doing the the filtering in a util function.
*/

    sendJSONResponse(res, 200, filteredData)

  } else if (req.url.startsWith('/api/continent') && req.method === 'GET') {

    const continent = req.url.split('/').pop()

    const filteredData = getDataByPathParams(destinations, 'continent', continent)

    sendJSONResponse(res, 200, filteredData)

  } else if(req.url.startsWith('/api/country') && req.method === 'GET'){
    const country = req.url.split('/').pop()

    const filteredData = getDataByPathParams(destinations, 'country', country)
    sendJSONResponse(res, 200, filteredData)
  }
  
  else {

    res.setHeader('Content-Type', 'application/json')
    sendJSONResponse(res, 404, ({
      error: "not found",
      message: "The requested route does not exist"
    }))   

  }
})

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`))
