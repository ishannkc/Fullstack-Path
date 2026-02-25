import http from 'node:http'

const server = http.createServer((req, res)=>{
    res.end('Hello from the server!')
})


const PORT = 8000
server.listen(PORT, ()=>{
    console.log(`Server running on port:${PORT}`)
})

/**
 * TO test:
 * Open a API tester: HTTPIE OR POSTMAN
 * Perform a GET request on http://localhost:8000 8000 is the PORT we have set
 * and you will get the res.end
 * 
 */