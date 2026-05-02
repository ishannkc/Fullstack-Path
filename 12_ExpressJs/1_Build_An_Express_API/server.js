import express from 'express'
import { startups } from './data/data.js'
import { getAllData } from './controllers/getAllData.js'
import { getDataByPathParams } from './controllers/getDataByPathParams.js'

const PORT = 8000

const app = express()

app.use('/api', apiRouter)

app.listen(PORT, ()=> console.log(`Sever running on port: ${PORT}`))
