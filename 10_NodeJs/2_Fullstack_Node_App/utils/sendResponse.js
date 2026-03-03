
    export function sendResponse(res, statusCode, content_type, payload){
        res.statusCode = statusCode
        res.setHeader('Content-Type', content_type)
        res.end(payload)
    }