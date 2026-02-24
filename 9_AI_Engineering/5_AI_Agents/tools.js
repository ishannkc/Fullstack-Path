export async function getCurrentLocation(){
    return 'Banepa, Nepal'
}

export async function getCurrentWeather(){
    const data = {
        temperature: '18 C',
        condtions: 'cloudy',
        precipitation: 'winter'
    }
   return JSON.stringify(data)
}

export const toolsfunc = [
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