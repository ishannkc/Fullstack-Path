import {supabase, popchoiceAI} from './config.js'
import movies from './content.js'



//since we have movies in an array of objects, embeddings cannot be created from objects, so we convert them into array of strings
const movieContent = movies.map(movie=>{
   return `${movie.content}`  //movie.content contains the movie title, year, and its description, so we including that includes everything
})

//create embeddings of the movies, and upload them to the database for later similarity search
async function main(){
    const embedding = await createEmbedding(movieContent)
    // await uploadToSupabase(embedding) //running the function again can cause duplicates in the database
}
main()

async function createEmbedding(input){
    try{
        return Promise.all(
            input.map(async(textChunk)=>{
                const response = await popchoiceAI.models.embedContent({
                    model: "gemini-embedding-001",
                    contents: textChunk
                })
                const data = {
                    movie_content: textChunk,
                    embedding: response.embeddings[0].values
                }
                return data
            })
        )
    } catch(e){
        console.error(`ERROR!: ${e.message}`)
        throw e
    }

}

async function uploadToSupabase(input){
    try{
    const{error} =  await supabase.from('mymovies_solo').insert(input)
    if(error){
        console.error('Supabase error: ', error)
        throw new Error ('Error uploading to database')
    }
    console.log(`Uploaded to Database`)
 } catch (e){
    console.error(`ERROR!: ${e.message}`)
    throw e
 }
}