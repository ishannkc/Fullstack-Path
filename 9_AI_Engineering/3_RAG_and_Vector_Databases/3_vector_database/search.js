//after embeddings from content.js are uploaded to the vector database 
import { ai, supabase } from './config.js'


const searchQuery = `a quick podcast that talks about life`

searchMatch(searchQuery)

async function searchMatch(inputQuery){
    //convert the search Query to embedding first
    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: inputQuery
    })
    // console.log(response.embeddings[0].values)
    const embedding = response.embeddings[0].values //store the values in a const

    //calculate similarity scores, now(function in similarity_search.sql)
    //after that


    console.log('checking vector match')
    //query to supabase to check for possible vector match
    const {data}  = await supabase.rpc('match_documents', {
        query_embedding: embedding,
        match_threshold: 0.50,
        match_count: 3
    })
    console.log(data)
}