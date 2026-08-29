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
CHALLENGE: Complete the `/:id` route!
1. Type req, res, and callback's return value
2. Pull the `id` from the path params
3. Find the pet that matches said `id`
4. Send back said pet with `res.json()`
       
Don't worry about non-existent IDs or other TypeScript yet
*/

app.get('/:id', (req:Request<{id: string}>, res:Response):void=>{
  //what now?
  const {id} = req.params
  const matchingPet = pets.find(pet => Number(id) === pet.id)
  res.json(matchingPet)
})

app.use((req:Request, res:Response<{message:string}>):void=>{
  res.status(404).json({message: "No endpoint found"})
})

app.listen(PORT, ():void =>{
  console.log("Listening on port: ", PORT)
})