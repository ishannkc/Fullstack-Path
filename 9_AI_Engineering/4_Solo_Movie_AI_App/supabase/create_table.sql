create table mymovies_solo (
  id bigserial primary key,
  movie_content text, 
  embedding vector(3072)                       
);
