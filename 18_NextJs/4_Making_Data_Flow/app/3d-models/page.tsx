import SearchForm from '@/components/SearchForm'
import ModelsGrid from '@/components/ModelsGrid'

import {getModels} from '@/lib/models'
import SortControls from '@/components/SortControls'
/*
CHALLENGE - Extract and pass the sort value into getModels
1. Add an optional `sort` value to the `searchParams` type
2. Create a `sort` variable from it:
   - If it exists, use it
   - Otherwise, default to an empty string (just like `search`)
3. Pass it into `getModels()` as the second argument

Don’t worry — `getModels()` doesn’t accept a second argument yet.
We’ll fix that next.
*/ 

export default async function ModelsPage({searchParams}:{
  searchParams:Promise<{search?:string, sort?:string}>
}){

  const search = (await searchParams).search?.toLowerCase() || ''
  const sort = (await searchParams).sort?.toLowerCase() || ''
  const models = await getModels(search, sort)
  
  return (
    <div>
      <SearchForm search = {search}/>
      <SortControls/>
      <ModelsGrid 
      search = {search}
      models={models}/>
    </div>
  )
}

