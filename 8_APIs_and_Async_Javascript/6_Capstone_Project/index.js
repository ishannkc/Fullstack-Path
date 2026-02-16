fetch("https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=space")
    .then(res => res.json())
    .then(data => {
        console.log(data)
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

        /**
         * Challenge: Add the name and icon of the cryptocurrency
         * to the upper-left of the dashboard page
         * 
         * Use `data.name` and `data.image.small` to access that info
         */
        console.log(data)
        document.getElementById('crypto-detail').innerHTML = `
                                                                <img src="${data.image.small}">
                                                                <span>${data.name}</span>
                                                                
        `
    })
    .catch(err => {
        console.log(err)
    })
