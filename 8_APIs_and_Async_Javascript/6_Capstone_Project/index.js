fetch("https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=nature")
    .then(res => res.json())
    .then(data => {
        document.body.style.backgroundImage = `url(${data.urls.full})`
		document.getElementById("author").textContent = `By: ${data.user.name}`
    })
    .catch(err => {
        // Use a default background image/author
        document.body.style.backgroundImage = `url(https://images.unsplash.com/photo-1537819191377-d3305ffddce4?crop=entropy&cs=srgb&fm=jpg&ixid=M3wxNDI0NzB8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzEyMjIzOTJ8&ixlib=rb-4.1.0&q=85
)`
		document.getElementById("author").textContent = `By: John Fowler`
    })

fetch(`https://api.coingecko.com/api/v3/coins/bitcoin`)


    .then(res => {  
        if(!res.ok){
            throw Error('Something went wrong') //if the server is down, or we don't get a 2xx response
        }
    return res.json()
})

    .then(data =>{
        document.getElementById('crypto-top').innerHTML = `
                                                                <img src="${data.image.thumb}">
                                                                <span>${data.name}</span>
                                                                <p>💲${data.market_data.current_price.usd}</p>
                                                                <p>⬆️${data.market_data.high_24h.usd}</p>
                                                                <p>⬇️${data.market_data.low_24h.usd}</p>
        `
    })
    .catch(err => {
        alert(err)
    })


function getCurrentTime(){
        const date = new Date()
       document.getElementById('time').textContent = date.toLocaleTimeString("en-us", {timeStyle: "medium"})
}

setInterval(getCurrentTime,1000) //refreshes every 1000 mili seconds

navigator.geolocation.getCurrentPosition(position => {
    console.log(position)
    console.log(position.coords.latitude)
    console.log(position.coords.longitude)

    fetch(`https://apis.scrimba.com/openweathermap/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&units=metric`)
    .then(res => {
        if(!res.ok){
            throw Error("Weather Data Not Available!")
        }
        return res.json()
    })
    .then(data =>{
        console.log(data)
        document.getElementById('weather').innerHTML = `
        <img src = " http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
    `
    })
    .catch(err=>alert(err))
})
   
/**
 * Challenge: Display the weather icon as an <img />
 * inside the <div id="weather">
 * 
 * This site shows an example URL for the icon:
 * https://openweathermap.org/weather-conditions
 * 
 * Note: the weather icon is found instead data.weather, which is
 * an array of weather for that area. You can just access the first
 * item in that array to get the icon ID.
 */
 