for larger documents, or larger texts it is better to break those texts into smaller chunks

this also makes sure, we don't go beyond the max_input_token_limit of an embedding model
    gemini-embedding-001 has max_input_token_limit of 2048 token per request
    - if auto_truncate is set to true, then if by any means, max_input_token_limit is exceeded, it will only create the embeddings for the first 2048 tokens
    - if set to false, then will give error, is limit is exceeded

for effective chunking, we can use different libraries and frameworks, use: Langchain
    docs: https://docs.langchain.com/oss/javascript/langchain/overview
    use TextSplitter, to split into smaller text chunks
    each chunk will be put in an array


    import {CharacterTextSplitter} from 'lamgchain/text_splitter'
        const splitter = new CharacterTextSplitter({
            separator: " ", split with spaces
            chunkSize: 150, no. of characters in a                  single chunk
            chunkOverlap: 15, the next chunk will have 15 characters from the former chunk, so it remains in order
                    })
                    const output = await splitter.createDocuments([text])

        but using RecursiveCharacterTextSplitter, is suitable as it has a default separators

