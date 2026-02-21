import { supabase, ai } from '../3_vector_database/config.js' //importing the same data 

const query = `training puppies`

main(query)

async function main(input){
    const embedding = await createEmbedding(input) //content to be embedded is send first, and the embedded value is stored in the const returned from the function
    const match = await searchMatch(embedding) //the returned match value is stored in the const
    // console.log(match.join(`\n or \n`))
    
    await getChatCompletion(match.join('\n---\n'), input) //since we get an array of returned content, we join them in a single string, separated by next line and --, so AI can know the separation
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
        console.log(data) //shows id, content and the similarity score
        //  console.log(data.map(item => item.content)) //store returned contents in an array, so every content can be included in the response
        return data.map(item => item.content)
        
}

const responsePrompt = `You are an enthusiastic podcast expert who loves recommending podcasts to people. You will be given two pieces of information - some context about podcast episodes and a question.

                        Your main job is to formulate a short answer to the question using the provided context.
                        Each podcast is separated by a line with three dashes(---). YOu must mention every podcast episode from the context in your answer, each with a brief rescription.
                        At the end, recommend one episode as your top pick. Do not skip any content.

                        Do not skip any context. If there are 5 contexts, mention all 5. If there are 3, mention all 3 and so on.

                        If the context is empty or does not contain relevant information, say, "Sorry, I don't know the answer." Please do not make up the answer
                        Remember: Do not use any information outside the provided context.

`

async function getChatCompletion(matchedContent, query){
    console.log(`Completing the chat`)
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-lite",
        contents: [
            {
            text: responsePrompt //set it for the response it provides
            },
            {
            text: `Context: ${matchedContent}` //the content it has to provide with the response
            },
            {
                text: `Question: ${query}` //search query, we made initially
            }
    ]
    })
    console.log(response.text)
}