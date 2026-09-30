import { BooksPageProps } from "@/types"
import BookGrid from "../components/BookGrid"
import { getBooks } from "../lib/books"
import Form from 'next/form'

async function Books({searchParams} : BooksPageProps) {
  const {query} = await searchParams
    const books = await getBooks()
    const filteredBooks = query ? books.filter(obj => obj.name.toLowerCase().includes(query.toLowerCase()) || obj.author.toLowerCase().includes(query.toLowerCase())) : books
  return (
    <>
      <Form action='/books'>
          <input type="text" name="query" defaultValue={query} placeholder="Midnight in Paris"   className="w-full max-w-md rounded-md border-2 border-black px-3 py-2"/>
      </Form>
    <BookGrid title='Books' books={filteredBooks}/>
    </>
  )
}

export default Books