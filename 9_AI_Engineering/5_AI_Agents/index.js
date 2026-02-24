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




const availableFunctions = {
    "getLocation": getCurrentLocation,
    "getWeather": getCurrentWeather
}

// availableFunctions.getLocation()
// availableFunctions["getLocation"]() both ways of accessing object property is the same

await agent('What is the weather today')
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
   
    /**
     * CHALLENGE:
     * 4. Calling the function
     * 5. Add an "Obversation" message with the results of the function call
     */
   const responseText = response.text
   messages.push({
    text: responseText
   })
    const responseLines = responseText.split("\n")
    console.log(responseLines)
    
    const actionRegex = /^Action: (\w+): (.*)$/
    const foundActionStr = responseLines.find(str => actionRegex.test(str))

    if(foundActionStr){
    const actions = actionRegex.exec(foundActionStr)
    // const actions = actionRegex["exec"](foundActionStr) same as above
    // console.log(actions)
    const [_, action, actionArg] = actions //destrucutring an array, [0] = _(indicating empty), [1] = action(FunctionName), [2] = [actionArg](Argument passed to the function)

    if(!availableFunctions.hasOwnProperty(action)){
        throw new Error(`Unknown action: ${action}: ${actionArg}`)
    }
    const observation = await availableFunctions[action](actionArg)
    messages.push({
        text: `Observation: ${observation}`
    })
    }
}
