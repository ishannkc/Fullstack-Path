# Vector Database
    storage to store vector embeddings, 
        not only it stores but has the capacity to retrieve embeddings quickly and at scale

- in tradidional databases, you have to run a query to access a certain             infromation, but through AI and vector database you can just simple access information details with normal simple prompts

    eg: you give an input, Who is the head of CS depart?
        it will first convert this input into embeddings and store it into its respective dimensional embedding, then check for similarly of the embeddings to find the correct user,
        (so if Ishan kc was the head of the CS depart, his vector embedding and the input's vector embedding will be very much similar(not exact) and that way you get access)

Supabase, pinecone, chroma are the ones that support vector embeddings