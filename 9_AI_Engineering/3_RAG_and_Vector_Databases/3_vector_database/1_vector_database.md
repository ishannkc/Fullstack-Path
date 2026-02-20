# Vector Database
    storage to store vector embeddings, 
        not only it stores but has the capacity to retrieve embeddings quickly and at scale

- in tradidional databases, you have to run a query to access a certain             infromation, but through AI and vector database you can just simple access information details with normal simple prompts

    eg: you give an input, Who is the head of CS depart?
        it will first convert this input into embeddings and store it into its respective dimensional embedding, then check for similarly of the embeddings to find the correct user,
        (so if Ishan kc was the head of the CS depart, his vector embedding and the input's vector embedding will be very much similar(not exact) and that way you get access)

Supabase, pinecone, chroma are the ones that support vector embeddings

### Supabase(postgres database)
    postgresSQL is not a dedicated vector database, but supabase supports a
    postgres extension called PG vector or vector that enables storing embeddings and performing vector similarity searches.
    
    - do npm install
    - do npm install @supabase/supabase-js

- Open Supabase, Create Organization and a New Project with API enabled
- Go to Extensions, enable vector(now you database is a vector database)
- Copy the supabase URL and secret API key and paste in you .env file


guide to create table and store content in vector embeddings(): https://supabase.com/blog/openai-embeddings-postgres-vector