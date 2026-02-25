export async function getCurrentLocation() {
    return 'Banepa, Nepal';
}

export async function getCurrentWeather({ location }) {
    // Accepts location as argument for compatibility
    const data = {
        temperature: '18 C',
        conditions: 'cloudy',
        precipitation: 'winter'
    };
    return JSON.stringify(data);
}

// Gemini expects function declarations in this format:
export const toolsfunc = [
    {
        name: "getLocation",
        description: "Get the user's current location",
        parameters: {
            type: "object",
            properties: {}
        }
    },
    {
        name: "getCurrentWeather",
        description: "Get the current weather for a given location",
        parameters: {
            type: "object",
            properties: {
                location: {
                    type: "string",
                    description: "City name, e.g. Banepa"
                }
            },
            required: ["location"]
        }
    }
];