export const sendJSONResponse = (res, statusCode, payload) => { //payload is the data we send
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Access-Control-Allow-Origin', '*') //CORS, * -> allow access from any origin
    res.setHeader('Access-Control-Allow-Methods', 'GET') //CORS, add the methods used in the api
    res.statusCode = statusCode
    res.end(JSON.stringify(payload))
}