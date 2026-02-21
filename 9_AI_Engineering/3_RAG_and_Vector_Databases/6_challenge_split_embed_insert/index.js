import { supabase, ai } from '../3_vector_database/config.js'
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters'
import { promises as fs } from "fs";



async function main(){
    const textChunks = await splitDocument()    
    const embeddingsAndContent = await createEmbedding(textChunks)
    // await addtoSupabase(embeddingsAndContent)   //commented out so duplicates cannot be formed
}
main()

async function splitDocument(){
    const data = await fs.readFile("movies.txt", "utf-8")

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 250,
        chunkOverlap: 35
    })
    return await splitter.createDocuments([data])
   
}
async function createEmbedding(textChunks){
    return await Promise.all( //so that we can return the data as well
        textChunks.map(async(chunk)=>{
        const response = await ai.models.embedContent({
            model: "gemini-embedding-001",
            contents: chunk.pageContent,//create embedding of each chunk one at a time, and the content is in .pageContent
            auto_truncate: false //if max_token_input per request, exceeds then will give error, otherwise if it was true, then will only create embeddings for the max tokens and stop
            })
            const data =   {
                content: chunk.pageContent,
                embedding: response.embeddings[0].values
            }
            return data
        })
    )
    
}

async function addtoSupabase(data){
    await supabase.from('movies_content').insert(data)
    console.log(`added to database`)
}

