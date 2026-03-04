import { getData } from '../utils/getData.js'
import { sendResponse } from '../utils/sendResponse.js'
import { parseJSONBody } from '../utils/parseJSONbody.js'
import { addNewSighting } from '../utils/addNewSightings.js'

export async function handleGet(res) {
  const data = await getData()
  const content = JSON.stringify(data)
  sendResponse(res, 200, 'application/json', content)
}  

export async function handlePost(req, res) {

  try{
    const parsedBody = await  parseJSONBody(req)
    console.log(parsedBody)
    await addNewSighting(parsedBody) //add to data.json
    sendResponse(res, 201, 'application/json', JSON.stringify(parsedBody))
  } catch (err){
    sendResponse(res, 400, 'application/json', JSON.stringify({error: err}))
  }
} 

// santizeData() 
// addNewSighting() will do the donkey work of adding the data to our dataset
// sendResponse()


