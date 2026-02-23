import {supabase, popchoiceAI} from './config.js'
import movies from './content.js'


//since all movies are array of objects, embeddings cannot be created for objects, so we convert each object into an array of strings from which embedding is created
const movieStrings = movies.map(movie => 
    `${movie.title} (${movie.releaseYear}) : ${movie.content}`
)


//create embeddings of the movies, and upload them to the database for later similarity search

createEmbedding(movieStrings)

async function createEmbedding(input){
    input.map(async(textChunk)=>{
        const response = await popchoiceAI.models.embedContent({
            model: "gemini-embedding-001",
            contents: textChunk
        })
        const data = {
            movieContent: textChunk,
            embedding: response.embeddings[0].values
        }
        console.log(data)
    })
}