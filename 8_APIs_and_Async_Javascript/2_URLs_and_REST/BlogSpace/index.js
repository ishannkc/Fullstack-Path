fetch("https://apis.scrimba.com/jsonplaceholder/posts")
    .then(res => res.json())
    .then(data => {
        const postsArr = data.slice(0, 5)
        let html = ""
        for (let post of postsArr) {
            html += `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <hr />
            `
        }
        document.getElementById("blog-list").innerHTML = html
    })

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
             * Challenge: Update the DOM with the new blog entry
             */

            document.getElementById('blog-list').innerHTML = `
                   <h3>${data.title}</h3>
                <p>${data.body}</p>
                <hr /> 
                ${document.getElementById('blog-list').innerHTML} 
            `
            //puts the newr post to the top
            //workflow:
                    //the new post gets added first and then at the bottom the same line is copied that will be the previous posts, 
                        // so if the bottom line is removed, then only the newest post will be rendered
        })
})
