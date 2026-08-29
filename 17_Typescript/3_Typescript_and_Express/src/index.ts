import express from 'express'
import type {Express, Request, Response} from 'express'
import cors from 'cors'

import {pets} from './data/pets'
import type {Pet} from './data/pets'

const PORT = 8000
const app:Express = express()

app.use(cors())

/*
CHALLENGE: Filter the pets by incoming species query and respond with the filtered list
1. Grab the `species` query parameter
2. Create a variable (and type it) to house filtered pets
3. Filter the pets by said parameter (and type the callback)
   (Make sure the strings you're comparing are lowercase!)
4. Send filtered data back via `res.json()`

Example API call: http://localhost:8000/&species=cat

Don't worry about any additional TypeScript yet.
You'll get an error if you try to run this. Don't worry, we'll handle it soon!
*/

app.get('/', (req:Request<{}, unknown, {}, {species?:string}>, res:Response<Pet[]>):void=> {
  const {species} = req.query
  if(!species){
   return res.json(pets)
  }
  const filteredSpecies:Pet[] = pets.filter((pet:Pet):boolean =>(
    pet.species.toLowerCase() === species.toLowerCase()
  ))
  res.json(filteredSpecies)
})

app.get('/:id', (req:Request<{id:string}>, res:Response<Pet|{message:string}>):void=>{
  const {id} = req.params
  const pet:Pet|undefined = pets.find((pet:Pet):boolean => pet.id.toString() === id)
  
  if (pet){
    res.json(pet)
  } else {
    res.status(404).json({message: "No pet with that ID"})
  }
  
  
})

app.use((req:Request, res:Response<{message:string}>):void=>{
  res.status(404).json({message: "No endpoint found"})
})

app.listen(PORT, ():void =>{
  console.log("Listening on port: ", PORT)
})