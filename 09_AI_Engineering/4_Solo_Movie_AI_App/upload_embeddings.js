import {supabase, popchoiceAI} from './config.js'
import movies from './content.js'



//since we have movies in an array of objects, embeddings cannot be created from objects, so we convert them into array of strings
const movieContent = movies.map(movie=>{
   return `${movie.title} ${movie.releaseYear} ${movie.content}`  //movie.content contains the movie title, year, and its description, so we including that includes everything
})


// console.log(movieContent)

//create embeddings of the movies, and upload them to the database for later similarity search
async function main(){
    const embeddings = await createEmbedding(movieContent)

    const data = movies.map((movie, idx) =>{
        return{
            title: movie.title,
            movie_description: movie.content,
            release_date: movie.releaseYear,
            embedding: embeddings[idx]
        }
    })
console.log(`Created Embeddings and Aligned Data`)
    await uploadToSupabase(data) //running the function again can cause duplicates in the database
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
                if(!response){
                    throw new Error(`Error creating embeddings!`)
                }
                return response.embeddings[0].values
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