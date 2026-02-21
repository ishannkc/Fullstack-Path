import { supabase, ai } from '../3_vector_database/config.js'

const query = `a movie that can great direction and doesn't feel boring, I need two`

async function main(input){
    const embeddedQuery = await createEmbeddingforQuery(input)
        console.log(`Similarities calculated in the database`)
   const matchedData = await searchMatch(embeddedQuery)
     await createChatCompletion(matchedData, input)
}

main(query)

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
        match_count: 10
    })
    console.log('Match found!')
    return data.map(obj => obj.content).join('\n')
}

const responsePrompt = `
You are a friendly and knowledgeable movie expert. The context you receive is a set of text chunks from a database, where each movie starts with a summary line in the format: "MovieTitle: Year | Age Rating | Duration | imdb Rating". The following lines are descriptions or details about that movie, until the next summary line appears. 

When answering the user's question, use all the information related to a single movie (the summary and its following description lines) as one group. If the context contains information about more than one movie, focus on the one most relevant to the question. 

Respond in a warm, conversational tone, and only use information present in the context. If you cannot find an answer, say, "Sorry, I couldn't find that information." Do not make up any details.
`;

async function createChatCompletion(match, query){
    console.log('Completing the chat')
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-lite",
        contents: [
            {
                text: responsePrompt
            },
            {
                text: `Context: ${match}`
            },
            {
                text: `Question: ${query}`
            }
        ]
    })
   console.log(response.text)
}