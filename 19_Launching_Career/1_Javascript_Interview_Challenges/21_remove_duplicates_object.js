

const mediaData =  [
    {
        id: 1,
        title: "Stranger Scrims", 
        duration: 40, 
        tags: ["supernatural", "horror", "drama"], 
    },
    {
        id: 2,
        title: "The Scrim of the Dragon", 
        duration: 60, 
        tags: ["drama", "fantasy"], 
    },
    {
        id: 3,
        title: "Scrim Hunters", 
        duration: 22, 
        tags: ["reality", "home improvement"], 
    },
    {
        id: 4,
        title: "This Old Scrim", 
        duration: 30, 
        tags: ["reality", "home improvement"], 
    },
    {
        id: 5,
        title: "What We Do in the Scrim", 
        duration: 55, 
        tags: ["drama", "comedy", "supernatural"], 
    },
    {
        id: 6,
        title: "The Scrimdalorian", 
        duration: 58, 
        tags: ["fantasy", "sci-fi", "adventure"], 
    },
]


/* Find All Unique Tags 

As a software dev at ScrimFlix, you're working on a feature 
to let users browse TV shows by tag. The first step is to collect all 
the tags from our data into a new array. Then we'll need 
to filter out the duplicate tags. 

Write a function that takes in the media data and returns
a flat array of unique tags.

Expected output: 
["supernatural", "horror", "drama",
"fantasy", "reality", "home improvement", "comedy", "sci-fi", "adventure"]

*/ 

function getUniqueTags(data){
    let uniqueTag = []

    data.forEach((item)=>{
        item.tags.forEach(tag=>{
            if(!uniqueTag.includes(tag)){
                uniqueTag.push(tag)
            }
        })
})
    return uniqueTag
}

function getUniqueTags2(data){
    //flatten all tags properties into a single array

    const allTags = data.flatMap((item)=>(
        item.tags
    ))
    let uniqueTags = []
    allTags.map((tag)=>{
        if(!uniqueTags.includes(tag)){
            uniqueTags.push(tag)
        }
    })
    return uniqueTags
}

function getUniqueTags3(data){
    const allTags = data.flatMap((item)=>item.tags)

    return [...new Set(allTags)]
}

console.log(getUniqueTags3(mediaData));

