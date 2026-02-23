import { popchoiceAI, supabase } from "./config.js";

document.getElementById('submit-btn').addEventListener('click', ()=>{
    const firstQuestion = document.getElementById('q1').value
const secondQuestion = document.getElementById('q2').value
const thirdQuestion = document.getElementById('q3').value
    console.log(firstQuestion)
console.log(secondQuestion)
console.log(thirdQuestion)
})


const query = [
    `My favourite movie right now is spiderman`,
    `I want to watch a superhero movie`,
    `I want something fun`
]
const finalQuery = query.join(' and ')
// console.log(finalQuery)

async function main(inputQuery){
   const queryEmbedding =  await createQueryEmbeddings(inputQuery)
   console.log('query embedding created')
   const match = await searchMatch(queryEmbedding)
   console.log(`Match found! Completing the chat.... \n\n`)
   await chatCompletion(inputQuery, match)
}
// main(finalQuery)
async function createQueryEmbeddings(input){
        try{
            const response = await popchoiceAI.models.embedContent({
                model: "gemini-embedding-001",
                contents: query
            })
            if(!response){
                throw new Error ('Error computing embeddings!')
            }
            return response.embeddings[0].values  
        } catch (e){
            console.error(`ERROR!: ${e.message}`)
            throw e
        }  
}
async function searchMatch(input){
    console.log('Searching for Match...')
    try{
        const {data, error} = await supabase.rpc('match_mymovies_solo', {
                query_embedding: input,
                match_threshold: 0.50,
                match_count: 5
        })
        if(error){
            console.error('Supabase error:', error);
        }
        return data
    } catch(e){
        console.error(`ERROR!: ${e.message}`)
        throw e
    }
}
let chatMessages = []
const responsePrompt = `
                    You are an enthusiastic movie expert who loves recommending movies to people. You will be given two pieces of information: some context about movies and a set of user preferences or questions.

Your main job is to formulate a short, friendly answer to the user's query using only the provided context. Mention the movies from the context that best match the user's preferences, each with a brief description and why it fits their request.

If the context is empty or does not contain relevant information, say, "Sorry, I don't know the answer." Please do not make up the answer. 
Only recommend movies from the Context not an outside content
Remember: Do not use any information outside the provided context.
`
async function chatCompletion(query, match){
    chatMessages.push(
        {
            text: responsePrompt
        },
        {
            text: `Context: ${match}`
        },
        {
            text: `Question: ${query}`
        }
    )
    try{
        const response = await popchoiceAI.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: chatMessages
        })
        if(!response){
            throw new Error (`Error with completing the chat`)
        }
        console.log(response.text)
    } catch (e){
        console.error(`ERROR!: ${e.message}`)
        throw e
    }
}