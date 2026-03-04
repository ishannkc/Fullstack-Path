import path from "node:path";
import fs from 'node:fs/promises'
import { sendResponse } from "./sendResponse.js";

export async function serveStatic(req, res, baseDir){
    const publicPath = path.join(baseDir, 'public')
    const filePath = path.join(publicPath, 
        req.url === '/' ? 'index.html': req.url
    )

    try{
        const content = await fs.readFile(filePath)

        sendResponse(res, 200, 'text/html', content)
    } catch (e){
        console.log(e.code)
    }

}