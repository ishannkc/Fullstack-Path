
import booksData from '../data/books.json'

export function getAllCategories():string[]{
    const categories = [...new Set(booksData.map(book => book.category))]
    // console.log(categories)
    const allCategories =  categories.map((str)=>(
         str.charAt(0).toUpperCase() + str.slice(1)
    ))
    // console.log(allCategories)
       
    return allCategories
}
