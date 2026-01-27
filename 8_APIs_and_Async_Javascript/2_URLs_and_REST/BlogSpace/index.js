let postsArray = []

fetch("https://apis.scrimba.com/jsonplaceholder/posts")
    .then(res => res.json())
    .then(data => {
        postsArray = data.slice(0, 5)
        renderPosts()
    })


function renderPosts(){
    let html = ''
    postsArray.forEach(post => 
        html += `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <hr />
            `
    )
    document.getElementById('blog-list').innerHTML = html
}

document.getElementById("new-post").addEventListener("submit", function(e) {
    e.preventDefault()
    const postTitle = document.getElementById("post-title").value
    const postBody = document.getElementById("post-body").value
    const data = {
        title: postTitle,
        body: postBody
    }
    fetch("https://apis.scrimba.com/jsonplaceholder/posts", {
        method: 'POST',
        body: JSON.stringify(
                data),
        headers: {
            "Content-Type" : "application/json"
        }
    })
    .then(res => res.json())
        .then(data => {
            console.log(data)
           /**
             * Challenge: Use our new renderPosts function to clean up this code.
             * 
             * Don't forget to update the postsArray variable first!
             */

           postsArray.unshift(data) //unshift adds an element to the start of the array
           renderPosts()

           document.getElementById('new-post').reset() //form.reset() resets the input values after form submission
        })
})
