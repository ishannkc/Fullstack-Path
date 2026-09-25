import React from 'react'

type PostDetailProps = {
    params: Promise<{
        id:number
    }>
}

async function PostDetail({params}:PostDetailProps) {
    const {id} = await params
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    const post = await res.json()
  return (
    <h1>{post.title}</h1>
  )
}

export default PostDetail