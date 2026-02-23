import { popchoiceAI, supabase } from "./config.js";

const query = [
    `My favourite movie right now is Se7en`,
    `I want to watch a calm movie`,
    `I want something interesting`
]
const finalQuery = query.join(' and ')
// console.log(finalQuery)

async function main(){
   const queryEmbedding =  await createQueryEmbeddings(finalQuery)
   console.log('query embedding created')
   await searchMatch(queryEmbedding)
}
main()
async function createQueryEmbeddings(input){

            const response = await popchoiceAI.models.embedContent({
                model: "gemini-embedding-001",
                contents: query
            })
            return response.embeddings[0].values    
}
async function searchMatch(input){
    console.log('Searching for Match...')
    const {data, error} = await supabase.rpc('match_mymovies_solo', {
            query_embedding: input,
            match_threshold: 0.50,
            match_count: 1
    })
    if(error){
        console.error('Supabase error:', error);
    }
    console.log(data)
}