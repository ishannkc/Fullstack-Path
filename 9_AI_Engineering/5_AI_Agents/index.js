import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'

const ai = new GoogleGenAI({})

const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: 
            [
                {
                text: 'Give me a list of activity ideas based on my current location and weather.'
                }
            ]
})
console.log(response.text)