import SearchForm from '@/components/SearchForm'
import ModelsGrid from '@/components/ModelsGrid'

import { getModels } from '@/lib/models'

/*
CHALLENGE - grab the `search` query using `searchParams`
1. Type `searchParams` 
   (remember, there might not be any parameters)
2. Use `searchParams` to get and store the `search` query (if it exists).
   (If it doesn't exist, `search` should be an empty string)

DOCS: https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional
*/

export default async function ModelsPage({searchParams}:{
  searchParams: Promise<{search:string}>
}){

  
  const search  = (await searchParams).search?.toLowerCase() || ''
  const models = await getModels(search)

  return (
    <div>
      <SearchForm/>
      <ModelsGrid models={models}/>
    </div>
  )
}