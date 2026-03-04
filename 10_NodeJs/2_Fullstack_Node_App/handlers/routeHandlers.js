import { getData } from '../utils/getData.js'
import { sendResponse } from '../utils/sendResponse.js'
import { parseJSONBody } from '../utils/parseJSONbody.js'
import { addNewSighting } from '../utils/addNewSightings.js'
import { sanitizeData } from '../utils/sanitizeData.js'
import { sightingEvents } from '../events/sightingEvents.js'

export async function handleGet(res) {
  const data = await getData()
  const content = JSON.stringify(data)
  sendResponse(res, 200, 'application/json', content)
}  

export async function handlePost(req, res) {

  try{
    const parsedBody = await  parseJSONBody(req)
    const sanitizedData = await sanitizeData(parsedBody)
    await addNewSighting(sanitizedData) //add to data.json

    /*
Challenge 2
1. At the top of this file, import the event emitter you have created.
2. Use it to emit a ‘sighting-added’ event. 
   What information does the listener function need?
3. Add a sighting to test!
*/

    sightingEvents.emit('sighting-added', sanitizedData)

    sendResponse(res, 201, 'application/json', JSON.stringify(parsedBody))
  } catch (err){
    sendResponse(res, 400, 'application/json', JSON.stringify({error: err}))
  }
} 


