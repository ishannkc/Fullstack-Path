import express from 'express'
import type {Express, Request, Response} from 'express'

import {pets} from './data/pets'

const PORT = 8000
const app:Express = express()

/*
CHALLENGE: Use the newly imported Request and Response types 
           to type the `req` and `res` parameters
*/

app.get('/', (req:Request, res:Response)=> {
  res.json(pets)
})

app.listen(PORT, ():void =>{
  console.log("Listening on port: ", PORT)
}) 