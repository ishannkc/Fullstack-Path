
    export function sendResponse(res, content_type, payload, statusCode){
        res.statusCode = statusCode
        res.setHeader('Content-Type', content_type)
        res.end(payload)
    }