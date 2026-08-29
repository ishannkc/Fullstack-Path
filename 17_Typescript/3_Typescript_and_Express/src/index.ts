/*
CHALLENGE: Send back a response
1. Add a GET route for `/` that responds with an empty JSON object.
2. Compile the app with `npx tsc`
3. Run the compiled JavaScript with `node dist/index.js`
   
(Ignore any TypeScript warning for now)
*/

import express, { Router } from 'express'
import type {Express} from 'express'

const PORT = 8000
const app:Express = express()




app.get('/', (req,res) =>res.json({}))




app.listen(PORT, ():void =>{
  console.log("Listening on port: ", PORT)
})