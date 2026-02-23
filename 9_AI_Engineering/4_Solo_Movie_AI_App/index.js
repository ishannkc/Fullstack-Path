import { popchoiceAI } from "./config.js";

const query = [
    `My favourite movie right now is Se7en`,
    `I want to watch a calm movie`,
    `I want something interesting`
]

async function main(){
   const queryEmbedding =  await createQueryEmbeddings(query)
   console.log(queryEmbedding)
}
main()
async function createQueryEmbeddings(input){
    return Promise.all(
        input.map(async(query)=>{
            const response = await popchoiceAI.models.embedContent({
                model: "gemini-embedding-001",
                contents: query
            })
            return response.embeddings[0].values
        })
    )
}