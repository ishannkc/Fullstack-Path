import type { Book, BookDetailPageProps } from "@/types";
import { getBooksById } from "@/app/lib/books";
import BookCard from "@/app/components/BookCard";

export default async function BookDetailPage({params}:BookDetailPageProps){
    const {id} = await params
    const book:Book = await getBooksById(id)
    // console.log(book)
    return (
        <div>
            <div>
                <BookCard key={book.id} book={book}/>
            </div>
        </div>
    )
}