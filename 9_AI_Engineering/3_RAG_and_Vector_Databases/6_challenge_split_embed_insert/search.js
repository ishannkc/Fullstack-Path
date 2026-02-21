import { supabase, ai } from '../3_vector_database/config.js'

const query = `oppenheimer`

async function main(){
    const embeddedQuery = await createEmbeddingforQuery(query)
        console.log(`Similarities calculated in the database`)
   const match = await searchMatch(embeddedQuery)
}

main()

async function createEmbeddingforQuery(input){
    try{
        const response = await ai.models.embedContent({
            model: 'gemini-embedding-001',
            contents: input
        })
        console.log(`Created embeddings`)
        return response.embeddings[0].values
    } catch(e){
        console.error(e)
    }
} 

async function searchMatch(input){
    console.log(`Searching for Match!`)
   const {data} =  await supabase.rpc('match_movies_content',{
        query_embedding: input,
        match_threshold: 0.50,
        match_count: 1
    })
    return data
}
