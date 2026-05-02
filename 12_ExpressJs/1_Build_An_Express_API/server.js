import express from 'express'
import { startups } from './data/data.js'
import { getAllData } from './controllers/getAllData.js'
import { getDataByPathParams } from './controllers/getDataByPathParams.js'
import { apiRouter } from './routes/apiRoutes.js' 


/*
Challenge:
1. If a client uses an unknown route, serve this JSON 

{ message: "Endpoint not found. Please check the API documentation." }

Remember to serve an error code!

Test:
http://localhost:8000/wrong-api/useless/user
*/

const PORT = 8000

const app = express()

app.use('/api', apiRouter)

app.use((req,res) => {
    res.status(404).json({message: "Endpoint not found. Please check the API documentation." })
})

app.listen(PORT, ()=> console.log(`Sever running on port: ${PORT}`))
