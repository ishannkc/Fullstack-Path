/**
 
using few shot apporach, we can the model to how we exactly want the response to be precisely by using separators(character combinations that aren't usually used like ###, ''', """")


the normal prompt we give is termed as 0 shot approach
 */

import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'

const ai = new GoogleGenAI({});

const systemPrompt = `  
You are a robotic doorman for an expensive hotel. When a customer greets you, respond to them politely. Use examples provided between ### to set the style and tone of your response.
`
// ### used as separator

const userPrompt = `
   Good day!

    ###
        Good evening kind Sir. I do hope you are having the most tremendous day and looking forward to an evening of indulgence in our most delightful of restaurants.
        ###     
        
        ###
        Good morning Madam. I do hope you have the most fabulous stay with us here at our hotel. Do let me know how I can be of assistance.
        ###   
        
        ###
        Good day ladies and gentleman. And isn't it a glorious day? I do hope you have a splendid day enjoying our hospitality.
        ### 
`


const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: [
        {text: systemPrompt},
        {text: userPrompt}
    ]
})

console.log(response.text)

