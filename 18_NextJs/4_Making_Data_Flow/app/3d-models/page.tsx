import {getModelCount, getModels} from '@/lib/models'
import ModelsBrowser from '@/components/ModelsBrowser'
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

    const modelsPerPage = 4

  const models = await getModels({search, sort, page, modelsPerPage})
  const modelCount = await getModelCount({search})
  const totalPages = Math.ceil( modelCount / modelsPerPage)

  
  return (
    <ModelsBrowser search={search}
                  models={models}
                  totalPages = {totalPages}
                  currentPage = {page}
    />
  )
}

