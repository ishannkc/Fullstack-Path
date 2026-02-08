const searchBtn = document.getElementById('search-btn');
const inputValue = document.getElementById('search-input')
const moviesContainer = document.getElementById('movies-container')


const API_KEY = 'c7244e8d'

async function handleSearch(){
    const res = await fetch(`https://www.omdbapi.com/?t=${inputValue.value}&apikey=${API_KEY}`)
    const data = await res.json()
    console.log(data)
    document.getElementById('initial-state').classList.add('hidden')
    if(data.Response === 'False'){
        document.getElementById('no-results-state').classList.remove('hidden')
        moviesContainer.classList.add('hidden')
    }else{
         moviesContainer.classList.remove('hidden')
         document.getElementById('no-results-state').classList.add('hidden')
        moviesContainer.innerHTML = `
        <div class="movie-card">
            <img class = "movie-poster" src="${data.Poster}" alt="${data.Title} Movie Poster">
                <h1 class = "movie-title" >${data.Title}</h1>
                <p class = "movie-rating">${data.imdbRating}</p>

            <p class = "movie-runtime">${data.Runtime}</p>
            <p class = "movie-genre">${data.Genre}</p>
            <a href="#" class="watchlist-btn" id = "add-watchlist">
                    <svg class="add-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                    Watchlist
                </a>
            <p class = "movie-plot">${data.Plot}</p>
        </div>
        `
        const watchListBtn = document.getElementById('add-watchlist')

        if (isInWatchlist(data.Title)) {
            watchListBtn.classList.add('added')
            watchListBtn.textContent = 'Added'
            watchListBtn.setAttribute('aria-disabled', 'true')
        } else {
            watchListBtn.addEventListener('click', (e) => {
                e.preventDefault()
                addtoLocalStorage(
                    data.Poster, data.Title, data.imdbRating, data.Runtime, data.Genre, data.Plot
                )
                watchListBtn.classList.add('added')
                watchListBtn.textContent = 'Added'
                watchListBtn.setAttribute('aria-disabled', 'true')
            })
        }
    }
        
}
function isInWatchlist(title){
    let watchlist
    if(localStorage.getItem('watchlist')){
        watchlist = JSON.parse(localStorage.getItem('watchlist'))
    } else{
        watchlist = []
    }

    return watchlist.some(function(movie){ //.some checks if there is any matching values in the array
        return movie.title === title //if title is same
    })
}



function addtoLocalStorage(image, title, rating, runtime, genre, plot){
    let watchlist
    if(localStorage.getItem('watchlist')) //we have a watchlist already, so add a new watchlist in that
    {
        watchlist = JSON.parse(localStorage.getItem('watchlist'))
    } else{
        watchlist = []
    }

    if(isInWatchlist(title)){
        console.log(`Is already in added`)
    } else{
    watchlist.push({
        image,
        title,
        rating,
        runtime,
        genre,
        plot
    })

    localStorage.setItem('watchlist', JSON.stringify(watchlist)) // add to localStorage
    }
    console.log(watchlist)
}

searchBtn.addEventListener('click', handleSearch)
inputValue.addEventListener('keypress', (e) => {
    if(e.key === 'Enter'){
        handleSearch()
    }
})