import express from 'express'
import type {Express, Request, Response} from 'express'
import cors from 'cors'

import {pets} from './data/pets'

const PORT = 8000
const app:Express = express()

app.use(cors())

app.get('/', (req:Request, res:Response):void=> {
  res.json(pets)
})

/* 
CHALLENGE: Create a 404 catch-all after the `/` route
           Don’t forget to type annotate everything!
           (there are 3 places)
           
HINT: In `hint.md`
*/
app.use((req:Request, res:Response)=>{
    res.status(404).json({message: 'End point not found. different '})
})

app.listen(PORT, ():void =>{
  console.log("Listening on port: ", PORT)
})

// test
