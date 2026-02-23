create table mymovies_solo (
  id bigserial primary key,
  title text,
  description text, 
  year int2
  embedding vector(3072)                       
);
