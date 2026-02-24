//same logic as index.js but faster and better approach
// using gemini api function calling 
// docs: https://ai.google.dev/gemini-api/docs/function-calling?example=meeting

import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'
import { getCurrentLocation, getCurrentWeather } from "./tools.js";

const ai = new GoogleGenAI({})



const availableFunctions = {
    "getLocation": getCurrentLocation,
    "getCurrentWeather": getCurrentWeather
}

// availableFunctions.getLocation()
// availableFunctions["getLocation"]() both ways of accessing object property is the same

await agent("What are some activity ideas that I can do this afternoon based on my location and weather?")

async function agent(query){
    const messages = [
        {
            text: `You are a helpful AI agent. Give highly specific answers based on the information you're provided. Prefer to gather information with the tools provided to you rather than giving basic, generic answers.`
        },
        {
            text: query
        }
    ]

    const MAX_ITERATIONS = 5 //set max no of iterations, so api calls aren't infinite(sometimes)
    

    for(let i =0; i<MAX_ITERATIONS; i++){
        console.log(`Iteration: #${i+1}`)
            const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: messages,
            tools:[ // tools mean what actions it has to perform or the functions it has to call, to complete the task
                {
                    type: "function",
                    function: {
                        name: "getLocation",
                        description: "Get the user's current location",
                        parameters:{
                            type: "object",
                            properties: {}
                        }
                    }
                },
                {
                    type: "function",
                    function: {
                        name: "getCurrentWeather",
                        description: "Get the current weather",
                        parameters:{
                            type: "object",
                            properties: {}
                        }
                    }
                }
            ]
           
            })
    
    const responseText = response.text
    console.log(responseText)

    }
}
