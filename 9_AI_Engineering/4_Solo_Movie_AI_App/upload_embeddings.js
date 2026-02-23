import {supabase, popchoiceAI} from './config.js'
import movies from './content.js'



//since we have movies in an array of objects, embeddings cannot be created from objects, so we convert them into array of strings
const movieContent = movies.map(movie=>{
   return `${movie.content}`  //movie.content contains the movie title, year, and its description, so we including that includes everything
})

//create embeddings of the movies, and upload them to the database for later similarity search
async function main(){
    const embedding = await createEmbedding(movieContent)
    console.log(embedding)
}
main()

async function createEmbedding(input){
    return Promise.all(
        input.map(async(textChunk)=>{
            const response = await popchoiceAI.models.embedContent({
                model: "gemini-embedding-001",
                contents: textChunk
            })
            const data = {
                movieContent: textChunk,
                embedding: response.embeddings[0].values
            }
            return data
        })
    )

}