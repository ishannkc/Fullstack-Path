import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'

const ai = new GoogleGenAI({
   
})

const input = `Hello! World`
const input2 = `Hello! Earth`
                
//a single change in the text format, uppercase , lowecase will also change embeddings values

const response = await ai.models.embedContent({
    model: "gemini-embedding-001", //dimensional embedding of 3072 values
    contents: [
        {
            text: input
        },
        {
            text:input2
        }
    ]
})
    console.log(response.embeddings)
    console.log(response.embeddings[0].values.length)
