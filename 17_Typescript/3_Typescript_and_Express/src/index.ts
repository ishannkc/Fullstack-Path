/*
MINI CHALLENGE: Add some types  
1. Use the `Express` type where it makes sense
2. Add a `void` return type where it makes sense
*/

import express from 'express'
import type {Express} from 'express'

const PORT = 8000
const app:Express = express()

app.listen(PORT, ():void=>{
  console.log("Listening on port: ", PORT)
})