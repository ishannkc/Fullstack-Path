import {getModelCount, getModels} from '@/lib/models'
import ModelsBrowser from '@/components/ModelsBrowser'
import { MODELS_PER_PAGE } from '@/lib/constants'
import { getQueryParams } from '@/lib/utils'
import { redirect } from 'next/navigation'
/*
CHALLENGE - Redirect out-of-bounds pages

1. Import `redirect` from `next/navigation`

2. In `3d-models/page.tsx`, check whether the current page is out of bounds:
   - less than 1
   - greater than the total number of pages

3. If the page is out of bounds, redirect the user back to:
   /3d-models
*/

export default async function ModelsPage({searchParams}:{
  searchParams:Promise<{search?:string, sort?:string, page?:string}>
}){

  const {search, sort, page} = getQueryParams(await searchParams)


  const models = await getModels({search, sort, page, modelsPerPage:MODELS_PER_PAGE})
  const modelCount = await getModelCount({search})
  const totalPages =Math.max(1,Math.ceil( modelCount / MODELS_PER_PAGE)) 

  if(page < 1 || page > totalPages || sort === null){
    redirect(`/3d-models`)
  }

  
  return (
    <ModelsBrowser search={search}
                  models={models}
                  totalPages = {totalPages}
                  currentPage = {page}
    />
  )
}

