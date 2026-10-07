import ModelsBrowser from '@/components/ModelsBrowser'
import { getCategoryBySlug } from '@/lib/categories'
import { MODELS_PER_PAGE } from '@/lib/constants'
import { getModelCount, getModels } from '@/lib/models'
import { notFound } from 'next/navigation'
import { getQueryParams } from '@/lib/utils'
import {redirect} from 'next/navigation'


/*  
CHALLENGE - Apply the same URL safeguards to the category page.  
  
Expected end goal:  
- Invalid query params should redirect to that specific category page
  
- The category page should handle queries like:
/3d-models/categories/fantasy?page=9999
/3d-models/categories/fantasy?page=abc
/3d-models/categories/fantasy?sort=banana
  
Use the same ideas we used on the main models page.  
(Don't forget about the change we made to totalPages)
*/

export default async function CategoryPage({params,searchParams}:{
  params:Promise <{categorySlug:string}>, searchParams: Promise<{sort?:string, search?:string, page?:string}>
}){
  const {categorySlug} = await params

  const {search, sort, page} = getQueryParams(await searchParams)

  const category = await getModels({categorySlug, sort, search, page, modelsPerPage:MODELS_PER_PAGE})
  const title = await getCategoryBySlug(categorySlug)

  const ModelCount = await getModelCount({search, categorySlug})
  const totalPages =Math.max(1,Math.ceil( ModelCount / MODELS_PER_PAGE)) 
 
   if(page < 1 || page > totalPages || sort === null){
     redirect(`/3d-models/categories/${categorySlug}`)
   }
  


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

