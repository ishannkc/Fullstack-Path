-- table with 3 columns, id, content and embedding
create table documents (
  id bigserial primary key, -- id of type bigserial(autoincrementing integer) set as primarykey(each entry is unique)
  content text, -- content of type text(to store the original text that provides embedding)
  embedding vector(3072) --embedding of type vector(that stores the vector representation of the text)
                        --(3072) = 3072 dimension for each embedding(embedding length)
                           -- since gemini model-001, has 3072 dimensional embedding we set that same value so that all the embedding values are stored
                                -- we can also custom set it to a lesser number, but that could not be accurate when performing vector similarity searches
);
