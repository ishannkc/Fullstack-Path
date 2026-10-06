import ModelsBrowser from '@/components/ModelsBrowser'
import { getCategoryBySlug } from '@/lib/categories'
import { getModels } from '@/lib/models'
import { notFound } from 'next/navigation'


/*
CHALLENGE 1 - Search within a category
1. In the category page, accept `search` as an optional searchParam
2. Type it properly
3. Clean the search value
   - If it exists, trim it
   - If it doesn't exist, use an empty string
4. Pass the cleaned search value into getModels()
5. Try searching from a category page
6. Stare lovingly at that error in the Runner 💅

Don't panic when it breaks.
That's expected, and we'll fix it in Part 2.
*/


export default async function CategoryPage({params,searchParams}:{
  params:Promise <{categorySlug:string}>, searchParams: Promise<{sort?:string, search?:string, page?:number}>
}){
  const {categorySlug} = await params
  const sort = (await searchParams).sort?.toLowerCase() || ''
    const search = (await searchParams).search?.toLowerCase().trim() || ''
    const page = (await searchParams).page || 1
    const modelsPerPage = 4
  const category = await getModels({categorySlug, sort, search, page, modelsPerPage})
  const title = await getCategoryBySlug(categorySlug)


  if(!title){
    notFound()
  }
  
  return (
    <ModelsBrowser
    categoryName = {title.name}
    models={category} 
    search={search}/>
  )
}