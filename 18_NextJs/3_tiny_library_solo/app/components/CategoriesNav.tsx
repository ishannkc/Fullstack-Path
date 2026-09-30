'use client'
import { getAllCategories } from '../lib/categories'
import NavLink from './NavLink'
import { usePathname } from 'next/navigation'

function CategoriesNav() {
    const pathName = usePathname()
    const categories: string[] = getAllCategories()
     
   
  return (
    <aside className="sticky top-0 z-10 w-full bg-white border-b border-gray-200 md:fixed md:w-64 md:top-52 md:translate-y-0 md:max-h-[calc(100vh-13rem)] md:overflow-y-auto md:border-none">
        <div className="relative">
            <nav className="w-full overflow-x-auto md:overflow-visible scrollbar-hide">
                <ul className="flex px-4 py-3 whitespace-nowrap md:flex-col md:p-0 md:space-x-0 md:space-y-3">
                    <NavLink href='/books' isActive = {pathName === '/books'}>All</NavLink>
                    {categories.map((category: string)=>(
                        <NavLink href={`/books/categories/${category.toLowerCase()}` }
                            isActive = {pathName === `/books/categories/${category.toLowerCase()}`}
                            key={category}
                        >
                            {category}
                        </NavLink>
                    ))}
                </ul>
            </nav>
        </div>
    </aside>
  )
}

export default CategoriesNav