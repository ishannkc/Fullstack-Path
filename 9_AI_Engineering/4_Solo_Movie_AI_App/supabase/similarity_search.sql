create or replace function match_mymovies_solo(
  query_embedding vector(3072),
  match_threshold float,
  match_count int
)
returns table (
  id bigint,
  movie_content text,
  similarity float
)
language sql stable
as $$
  select
    mymovies_solo.id,
    mymovies_solo.movie_content,
    1 - (mymovies_solo.embedding <=> query_embedding) as similarity
  from mymovies_solo
  where 1 - (mymovies_solo.embedding <=> query_embedding) > match_threshold
  order by similarity desc
  limit match_count;
$$;