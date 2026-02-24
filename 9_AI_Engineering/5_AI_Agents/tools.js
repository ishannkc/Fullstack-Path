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