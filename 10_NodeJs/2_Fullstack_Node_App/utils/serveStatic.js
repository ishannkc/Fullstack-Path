import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js'
import { getContentType } from './getContentType.js'

export async function serveStatic(baseDir, req, res) {

  const publicPath = path.join(baseDir, 'public')
  const filePath = path.join(publicPath, 
    req.url === '/' ? 'index.html' : req.url)
    
    const ext = path.extname(filePath)
    const contentType = getContentType(ext)

try{
   const content = await fs.readFile(filePath)
   sendResponse(res, contentType, content, 200)
} catch (e){
  /*
Challenge:

 If the error code is “ENOENT”, serve the 404.html page.  
 If there’s another error, serve a 500 with this string: 
 `<html><h1>Server Error: ${err.code}</h1></html>`. 

The Content-Type for the 500 can be ‘text/html’.
*/
   console.log(e.code)
   if(e.code === 'ENOENT'){
    const content = await fs.readFile(path.join(publicPath, '404.html'))
    sendResponse(res, 'text/html', content, 404)
   } else {
    sendResponse(res, 'text/html', `<html><h1>Server Error: ${err.code}</h1></html>`, 500)
   }
}


}
