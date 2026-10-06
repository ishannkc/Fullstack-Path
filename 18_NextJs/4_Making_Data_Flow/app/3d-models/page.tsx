import {getModelCount, getModels} from '@/lib/models'
import ModelsBrowser from '@/components/ModelsBrowser'
import { MODELS_PER_PAGE } from '@/lib/constants'
/*
CHALLENGE - Determine totalPages
1. Import getModelCount.
2. Call getModelCount() with the current search value.
3. Store the result in a modelCount variable.
4. Divide that count by modelsPerPage.
5. Use Math.ceil() so partial pages still count as a full page.
6. Store the result in a totalPages variable.
*/

export default async function ModelsPage({searchParams}:{
  searchParams:Promise<{search?:string, sort?:string, page?:number}>
}){

  const search = (await searchParams).search?.toLowerCase() || ''
  const sort = (await searchParams).sort?.toLowerCase() || ''
  const page = Number((await searchParams).page) || 1


  const models = await getModels({search, sort, page, modelsPerPage:MODELS_PER_PAGE})
  const modelCount = await getModelCount({search})
  const totalPages = Math.ceil( modelCount / MODELS_PER_PAGE)

  
  return (
    <ModelsBrowser search={search}
                  models={models}
                  totalPages = {totalPages}
                  currentPage = {page}
    />
  )
}

