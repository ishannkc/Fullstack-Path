import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'

const ai = new GoogleGenAI({
   
})


const content = [
    'Hello! World',
    'My name is: '
]
                
//a single change in the text format, uppercase , lowecase will also change embeddings values

async function main(input){
    input.map(async(textChunk)=>{
            const response = await ai.models.embedContent({
        model: "gemini-embedding-001", //dimensional embedding of 3072 values
        contents: textChunk 
        })
        const data = {
            content: textChunk,
            embedding:  response.embeddings[0].values
        }
        console.log(data)
    })
    }

main(content)

