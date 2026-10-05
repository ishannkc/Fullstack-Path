import ModelsBrowser from '@/components/ModelsBrowser'
import { getCategoryBySlug } from '@/lib/categories'
import { getModels } from '@/lib/models'
import { notFound } from 'next/navigation'


/*
CHALLENGE - Handle a missing category
1. Create a new not-found.tsx file inside:
   /3d-models/categories/[categorySlug]
2. Use the reusable NotFoundUI component
3. Customise the content for a missing category
4. In the category page, check whether the category exists
5. If no category is found, call notFound()
*/


export default async function CategoryPage({params,searchParams}:{
  params:Promise <{categorySlug:string}>, searchParams: Promise<{sort?:string}>
}){
  const {categorySlug} = await params
  const sort = (await searchParams).sort?.toLowerCase() || ''
  const category = await getModels({categorySlug, sort})
  const title = await getCategoryBySlug(categorySlug)

  if(!title){
    notFound()
  }
  
  return (
    <ModelsBrowser
    categoryName = {title.name}
    models={category} />
  )
}