create or replace function match_movies_content(
  query_embedding vector(3072),
  match_threshold float,
  match_count int
)
returns table (
  id bigint,
  content text,
  similarity float
)
language sql stable
as $$
  select
    movies_content.id,
    movies_content.content,
    1 - (movies_content.embedding <=> query_embedding) as similarity
  from movies_content
  where 1 - (movies_content.embedding <=> query_embedding) > match_threshold
  order by similarity desc
  limit match_count;
$$;