import { supabase, ai } from '../3_vector_database/config.js'

const query = `My name is Ishan, suggest me a combat movie`
// const query = `What is my name?` //works in browser, as it has persistent environment, and the server doesn't end ask task completion

async function main(input){
    try{
    const embeddedQuery = await createEmbeddingforQuery(input)
    console.log(`Similarities calculated in the database`)
   const matchedData = await searchMatch(embeddedQuery)
    await createChatCompletion(matchedData, input)
    } catch(e){
        console.error(`ERROR: ${e.message}`)
        throw e
    }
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
       console.error(`ERROR: ${e.message}`)
        throw e
    }
} 

async function searchMatch(input){
    console.log(`Searching for Match!`)
    try{
        const {data, error} =  await supabase.rpc('match_movies_content',{
            query_embedding: input,
            match_threshold: 0.50,
            match_count: 7
        })
        if(error){
            throw Error(`Error searching for match in database`)
        }
        if(!data){
            throw Error ('No match found!')
        }
        console.log('Match found!')
        return data.map(obj => obj.content).join('\n')
    } catch (e){
        console.error(`ERROR: ${e.message}`)
        throw e
    }
}

const responsePrompt = `
You are a friendly and knowledgeable movie expert. The context you receive is a set of text chunks from a database, where each movie starts with a summary line in the format: "MovieTitle: Year | Age Rating | Duration | imdb Rating". The following lines are descriptions or details about that movie, until the next summary line appears. 

When answering the user's question, use all the information related to a single movie (the summary and its following description lines) as one group. If the context contains information about more than one movie, focus on the one most relevant to the question. 

Respond in a warm, conversational tone, and only use information present in the context. If you cannot find an answer, say, "Sorry, I couldn't find that information." Do not make up any details.
Remember: Do not use any information outside the provided context.
`;

let chatMessages =[]
async function createChatCompletion(match, query){
    console.log('Completing the chat')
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
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: chatMessages
        })
        console.log(response.text)
        chatMessages.push(
            {
                text: response.text
            }
        ) //push your question's response to the upcoming chat, so that it can remeber the chatHistory
    } catch(e){
        console.error(`ERROR: ${e.message}`)
        throw e
    }
}