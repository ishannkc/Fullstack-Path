import type { CategoryPageProps } from "@/types"
import BookGrid from "@/app/components/BookGrid"
import { getBooks } from "@/app/lib/books"

async function CategoryPage({params}:CategoryPageProps) {
    const {categoryName} = await params
    const formattedCategoryName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1)

    const category = await getBooks({category: categoryName})
    // console.log(category)
  return (
               <BookGrid title={formattedCategoryName} books={category}/>
  )
}

export default CategoryPage