import ModelsBrowser from '@/components/ModelsBrowser'
import { getCategoryBySlug } from '@/lib/categories'
import { MODELS_PER_PAGE } from '@/lib/constants'
import { getModelCount, getModels } from '@/lib/models'
import { notFound } from 'next/navigation'


/*  
CHALLENGE - Add pagination to the category page  
  
PART 1: Update getModelCount()  

1. Update getModelCount() (lib/models.ts) so it can accept:  
- search  
- categorySlug  

2. If categorySlug exists, update the SQL query so it only counts models  
from that category.  
  
3. Make sure this works alongside search.  
   So if both search and categorySlug exist, both conditions should apply.  
  
PART 2: Update category/page.tsx  
  
4. Grab `page` from the URL using `searchParams`.  
  
5. Set `modelsPerPage`.  
  
6. Use `getModelCount()` to determine `totalPages`.  
Make sure you pass in both:  
- search  
- categorySlug  
  
4. Update the call to `getModels()` so it receives:  
- page  
- modelsPerPage  
  
5. Pass `totalPages` and `currentPage` into `ModelsBrowser`.  
  
Don't worry about any repeated code right now.  
We'll clean that up later.  
*/

export default async function CategoryPage({params,searchParams}:{
  params:Promise <{categorySlug:string}>, searchParams: Promise<{sort?:string, search?:string, page?:number}>
}){
  const {categorySlug} = await params
  const sort = (await searchParams).sort?.toLowerCase() || ''
    const search = (await searchParams).search?.toLowerCase().trim() || ''
    const page = (await searchParams).page || 1
  const category = await getModels({categorySlug, sort, search, page, modelsPerPage:MODELS_PER_PAGE})
  const title = await getCategoryBySlug(categorySlug)

  const ModelCount = await getModelCount({search, categorySlug})
  const totalPages = Math.ceil(ModelCount/MODELS_PER_PAGE)
  


  if(!title){
    notFound()
  }
  
  return (
    <ModelsBrowser
    categoryName = {title.name}
    models={category} 
    search={search}
    totalPages = {totalPages}
    currentPage = {page}
    />
    
  )
}