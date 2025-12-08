    const posts = [
        {
            name: "Gustave Courbet",
            username: "gus1819",
            location: "Ornans, France",
            avatar: "images/avatar-courbet.jpg",
            post: "images/post-courbet.jpg",
            comment: "i'm feelin a bit stressed tbh",
            likes: 4
        },
            {
            name: "Joseph Ducreux",
            username: "jd1735",
            location: "Paris, France",
            avatar: "images/avatar-ducreux.jpg",
            post: "images/post-ducreux.jpg",
            comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
            likes: 152
        }
    ]

    const AppEL = document.getElementById('app-el')
    let LikeEl = document.querySelectorAll('.likes')//extracting the content in the <span> element
    const LikeIcon = document.querySelectorAll('.like')

    //extracting value from the text element
    let Like = parseInt(LikeEl.textContent)
    console.log(Like)


LikeIcon.addEventListener("click", function(){
    Like++;  
    LikeEl.innerHTML = `<strong>${Like} likes</strong>`;
})

//render posts
    for(let i = 0; i<posts.length; i++){
        AppEL.innerHTML += `
                            <article class="post">

                <header class="post-header">
                    <img src="${posts[i].avatar}" alt="Vincent van Gogh" class="avatar">
                    <div class="user-info">
                        <h2 class="username">${posts[i].name}</h2>
                        <p class="location">${posts[i].location}</p>
                    </div>
                </header>

                <figure class="post-image">
                    <img src="${posts[i].post}" alt="Artwork by van Gogh">
                </figure>

                <footer class="post-footer">

                    <section class="post-actions">
                        <img class="like" src="images/icon-heart.png" alt="Like" id = "like-icon">
                        <img class="comment" src="images/icon-comment.png" alt="Comment">
                        <img class="share" src="images/icon-dm.png" alt="Share">
                    </section>

                    <span id = "like-el" class="likes"><strong>${posts[i].likes} likes</strong></span>

                    <p class="caption">
                        <strong>${posts[i].username}</strong> ${posts[i].comment}
                    </p>

                </footer>
            </article>
            
        
    `
    }

