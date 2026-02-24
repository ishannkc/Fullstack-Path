import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'
import { getCurrentLocation, getCurrentWeather } from "./tools.js";

const ai = new GoogleGenAI({})


const location = await getCurrentLocation()
const weather =  await getCurrentWeather()


const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: 
            [
                {
                text: `Give me a list of activity ideas based on my location: ${location} and weather: ${weather}`
                }
            ]
})
console.log(response.text)