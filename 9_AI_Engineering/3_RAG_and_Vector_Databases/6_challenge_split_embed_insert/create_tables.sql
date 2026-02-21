create table movies_content (
  id bigserial primary key, 
  
  embedding vector(3072) 
);