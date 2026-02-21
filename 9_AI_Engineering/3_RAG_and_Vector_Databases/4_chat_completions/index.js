import { supabase, ai } from '../3_vector_database/config.js' //importing the same data 

const query = `something peaceful and relaxing`

main(query)

async function main(input){
    const embedding = await createEmbedding(input) //content to be embedded is send first, and the embedded value is stored in the const returned from the function
    const match = await searchMatch(embedding) //the returned match value is stored in the const
    console.log(match)
}   

async function createEmbedding(input){
    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: input
    })
    console.log('returning embedding')
     return response.embeddings[0].values //returns the vector embedding 
}

async function searchMatch(embeddedValue){
    console.log(`Searching for match`)
        const {data} = await supabase.rpc('match_documents',{
            query_embedding: embeddedValue,
            match_threshold: 0.50,
            match_count: 1
        })
        console.log(data)
        return data[0].content //return only the content
}