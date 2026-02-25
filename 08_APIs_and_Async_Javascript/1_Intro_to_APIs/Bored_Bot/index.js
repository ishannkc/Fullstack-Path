document.getElementById('get-btn').addEventListener('click', function(){
    fetch("https://apis.scrimba.com/bored/api/activity")
        .then(response => response.json())
        .then(data => {
            console.log(data)
            document.getElementById('get-idea').textContent = data.activity
            document.body.classList.add('gradient')
        })
})