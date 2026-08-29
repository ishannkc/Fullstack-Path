import express from 'express'
import type {Express, Request, Response} from 'express'
import cors from 'cors'

import {pets, Pet} from './data/pets'


const PORT = 8000
const app:Express = express()

app.use(cors())

app.get('/', (req:Request, res:Response<Pet[]>):void=> {
  res.json(pets)
})
/*
CHALLENGE: Make the Response type more specific
           for this `/` route!
TIP: You may need to export and import a custom type
*/
app.use((req:Request, res:Response<{message: string}>)=>{
    res.status(404).json({message: 'End point not found. different '})
})

app.listen(PORT, ():void =>{
  console.log("Listening on port: ", PORT)
})

