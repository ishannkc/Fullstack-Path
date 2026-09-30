import booksData from '../data/books.json'
import type { Book, GetBookParams } from '@/types'

export async function getBooks({category}:GetBookParams = {}):Promise<Book[]>{
    let filteredBooks = [...booksData]

    if(category){
        filteredBooks = booksData.filter(
            (book:Book) => book.category === category
        )
    }
    console.log(filteredBooks)
    return filteredBooks
}

export async function getBooksById(id : number | string):Promise<Book>{
    const foundBook = booksData.find((book:Book)=> 
        book.id.toString() === id.toString()
    )

    if(!foundBook){
        throw new Error(`Model with ${id} not found`)
    }

    return foundBook
    }