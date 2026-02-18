import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'
/**
 * Challenge:
 * 1. Ask OpenAI to explain something complicated 
 *    to you. For example Quantum Computing.
 * 
 * Prompt Engineering Stretch Goals
 * - See if you can control the level of complexity of 
 *   the generated content, for example is this for 
 *   10-year-olds or college kids?
 * - See if you can control the length of the output.
 * **/ 
 
 const ai = new GoogleGenAI({

 })
 
 const systemPrompt = ` 
                    You are a helpful Science Assistant, your explanation are in simple words even a 10-year-old or a college kid can get the grasp of it. Keep the length of the answer about 5 lines and concise with simple words.
 `
 const userPrompt = `
                Explain Quantum Computing
 `
 
 const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
        {text: systemPrompt},
        {text: userPrompt}
    ]
})

console.log(response.text)
