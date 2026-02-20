import { ai, supabase } from './config.js'
import podcasts from "./content.js"


// main(podcasts)
//doing this again will add the embeddings to the database and can cause duplicates
export async function main(input){
    input.map(async(textChunk)=>{
        const response = await ai.models.embedContent({
            model: "gemini-embedding-001",
            contents: textChunk
        }) 
        const data = {
            content: textChunk,
            embedding: response.embeddings[0].values
        }
        console.log(data) 

        //insert content and embeddings to supabase
        await supabase.from('documents').insert(data) //createClient(url, apikey).from('table_name').insert()
    })
    console.log(`uploaded to database`)
}

