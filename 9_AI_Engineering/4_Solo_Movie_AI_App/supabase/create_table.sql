create table mymovies_solo (
  id bigserial primary key,
  content text, 
  embedding vector(3072)                       
);
