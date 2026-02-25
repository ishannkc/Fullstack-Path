export const sendJSONResponse = (res, statusCode, payload) => { //payload is the data we send
    res.setHeader('Content-Type', 'application/json')
    res.statusCode = statusCode
    res.end(JSON.stringify(payload))
}