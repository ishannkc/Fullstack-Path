import express from 'express'
import type {Express, Request, Response} from 'express'
import cors from 'cors'

import {pets} from './data/pets'
import type {Pet} from './data/pets'

const PORT = 8000
const app:Express = express()

app.use(cors())

app.get('/', (req:Request, res:Response<Pet[]>):void=> {
  res.json(pets)
})

/*
CHALLENGE: Type and complete the `/:id` route
    1. Type everything in the `.find()` callback function
    2. Type the `pet` variable (keeping in mind that
       we might not find a pet with that ID)
    3. Handle what happens if we don't find a
       pet with the provided ID
    4. Type the Response generic
*/

app.get('/:id', (req:Request<{id:string}>, res:Response<  Pet |{message:string}>):void=>{
  const {id} = req.params
  const pet:Pet | undefined = pets.find((pet:Pet):boolean => pet.id.toString() === id)
  if(!pet){
     res.status(404).json({message: `Pet for ${id} doesn't exist`})
  }else{

    res.json(pet)
  }

})

app.use((req:Request, res:Response<{message:string}>):void=>{
  res.status(404).json({message: "No endpoint found"})
})

app.listen(PORT, ():void =>{
  console.log("Listening on port: ", PORT)
})