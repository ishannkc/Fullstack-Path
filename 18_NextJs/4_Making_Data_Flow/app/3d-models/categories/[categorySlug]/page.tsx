import ModelsBrowser from '@/components/ModelsBrowser'
import { getCategoryBySlug } from '@/lib/categories'
import { MODELS_PER_PAGE } from '@/lib/constants'
import { getModelCount, getModels } from '@/lib/models'
import { notFound } from 'next/navigation'
import { getQueryParams } from '@/lib/utils'

export default async function CategoryPage({params,searchParams}:{
  params:Promise <{categorySlug:string}>, searchParams: Promise<{sort?:string, search?:string, page?:string}>
}){
  const {categorySlug} = await params

  const {search, sort, page} = getQueryParams(await searchParams)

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