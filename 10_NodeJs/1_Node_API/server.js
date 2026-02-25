import http from 'node:http'

const server = http.createServer((req, res)=>{
    res.write('Hello! this is data1')
    res.write('Hello! this is data2')              //callback function that executes at the end of process(shows in the terminal console)
    res.end('These are all the responses', "utf8", ()=> console.log('end of the response'))
    //when written .write() method, the it must end with .end(), to let the browser know that the response has ended
})


const PORT = 8000
server.listen(PORT, ()=>{
    console.log(`Server running on port:${PORT}`)
})

/**
 * TO test:
 * Open a API tester: HTTPIE OR POSTMAN
 * Perform a GET request on http://localhost:8000 8000 is the PORT we have set
 * and you will get the data
 * 
 */