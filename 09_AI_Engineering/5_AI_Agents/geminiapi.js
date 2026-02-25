import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'
import { getCurrentLocation, getCurrentWeather, toolsfunc } from "./tools.js";

const ai = new GoogleGenAI({});

const availableFunctions = {
    "getLocation": getCurrentLocation,
    "getCurrentWeather": getCurrentWeather
};

async function agent(query) {
    let messages = [
        {
            text: `You are a helpful AI agent. Give highly specific answers based on the information you're provided. Prefer to gather information with the tools provided to you rather than giving basic, generic answers. You must use the provided tools to get location and weather before suggesting activities.`
        },
        {
            text: query
        }
    ];

    const MAX_ITERATIONS = 5;

    // for (let i = 0; i < MAX_ITERATIONS; i++) {
    //     console.log(`Iteration: #${i + 1}`);
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: messages,
            tools: [
                {
                    functionDeclarations: toolsfunc
                }
            ]
        });

       console.log(response)
                
    // }
}

// Start the agent
await agent("What are some activity ideas that I can do this afternoon based on my location and weather?");