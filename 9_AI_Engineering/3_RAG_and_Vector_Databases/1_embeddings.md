# Embeddings (language AI understands)
    mathematical concept that refers to placing one object into a different space

- we send a query, that text is translated into a format called embeddings for AI to understand

- keywords with similar meanings, have similar vector values, so they are kept in a cluster and different meaning keywords have distinct values 
    so they are kept far from each other


this is just a simplified 2d vector embeddings representation, as in real world they span across hundreds of dimensions
- Eg; King(2,6) and Man(3,4) since these two words are related with the context of gender = male, they have the same similar values, 
    so whenever you type in the query King to the AI, it relates to the word Man, as they are kept in togther
    Similarly, Woman(1,4), is kept a bit far, as they do not match gender = male, but match the context of 
        gender, so this way different queries are set into vector embeddings, in a cluster or far from each depending upon their meanings
        and hence is implemented into the real world, (search engines, recommendation system)