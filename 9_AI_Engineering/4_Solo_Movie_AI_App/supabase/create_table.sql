create table mymovies_solo (
  id bigserial primary key,
  title text,
  movie_description text, 
  release_date int2
  embedding vector(3072)                       
);
