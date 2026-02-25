## Similarity Search 
    we give a search query, it is converted to embeddings and then similariy search is perfomed

### most used Method(Cosine Similartiy)
    it measures the similarity between two vectors

Supabase with PG Vector extension already has a Similariy search function
    docs: https://supabase.com/docs/guides/ai/semantic-search
    running that funciton will give us similarity scores by comparing our
    search query's embedding to the embeddings in the database

- Now we can query Supabase for the nearest vector match
    (also in the docs)
    const {data} = await supabase.rpc('function_name',{
        query_embedding: our_input_text_query's_embedding
        match_threshold: 0.50(ranges from 0 - 1)
                            <!-- if similarity score exceeds the threshold value, it is considered a similar and gets returned, run a few tests to see which threshold is applicable(usally set to 0.50) -->
        match_count: (no of matches you want)
    })

    console.log(data) //will log the data, that has similariyScores greather than the threshold