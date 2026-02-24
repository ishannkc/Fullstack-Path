import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'
import { getCurrentLocation, getCurrentWeather } from "./tools.js";

const ai = new GoogleGenAI({})


const systemPrompt = `

You cycle through Thought, Action, PAUSE, Observation. At the end of the loop you output a final Answer. Your final answer should be highly specific to the observations you have from running
the actions.
1. Thought: Describe your thoughts about the question you have been asked.
2. Action: run one of the actions available to you - then return PAUSE.
3. PAUSE
4. Observation: will be the result of running those actions.

Available actions:
- getCurrentWeather: 
    E.g. getCurrentWeather: Salt Lake City
    Returns the current weather of the location specified.
- getLocation:
    E.g. getLocation: null
    Returns user's location details. No arguments needed.

Example session:
Question: Please give me some ideas for activities to do this afternoon.
Thought: I should look up the user's location so I can give location-specific activity ideas.
Action: getLocation: null
PAUSE

You will be called again with something like this:
Observation: "New York City, NY"

Then you loop again:
Thought: To get even more specific activity ideas, I should get the current weather at the user's location.
Action: getCurrentWeather: New York City
PAUSE

You'll then be called again with something like this:
Observation: { location: "New York City, NY", forecast: ["sunny"] }

You then output:
Answer: <Suggested activities based on sunny weather that are highly specific to New York City and surrounding areas.>

`

/**
 * Challenge: Set up the function
 * 1. Create a function called `agent` that takes a `query` as a parameter
 * 2. Create a messages array that follows the pattern gemini expects for 
 *    its chat completions endpoint. The first message should be the system
 *    prompt we wrote above, and the second message should be the query 
 *    from the user found in the `agent` function parameter.
 * 3. Move the code below inside the function (and uncomment it)
 * 4. Call the function with a string query of any kind and see what gets returned.
 */



await agent('What can I do today?')
async function agent(query){
    const messages = [
        {
            text: systemPrompt
        },
        {
            text: query
        }
    ]

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-lite",
        contents: messages
    })
    console.log(response.text)
    /**
     * CHALLENGE:
     * 1. Split the string on the newline character ("\n")
     * 2. Search through the array of strings for one that has "Action:"
     *      regex to use: 
     *      const actionRegex = /^Action: (\w+): (.*)$/
     * 3. Parse the action (function and parameter) from the string
     */
   const responseText = response.text
    const responseLines = responseText.split("\n")
    
    const actionRegex = /^Action: (\w+): (.*)$/
    const foundActionStr = responseLines.find(str => actionRegex.test(str))
    const actions = actionRegex.exec(foundActionStr)
    console.log(actions)
}
