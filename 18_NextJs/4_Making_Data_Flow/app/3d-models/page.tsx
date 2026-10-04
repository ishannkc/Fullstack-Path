import SearchForm from '@/components/SearchForm'
import ModelsGrid from '@/components/ModelsGrid'

import {getModels} from '@/lib/models'
import SortControls from '@/components/SortControls'


export default async function ModelsPage({searchParams}:{
  searchParams:Promise<{search?:string}>
}){

  const search = (await searchParams).search?.toLowerCase() || ''
  const models = await getModels(search)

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

/*  
CHALLENGE 1 - Dynamic ModelsGrid title  
- Pass `search` into `ModelsGrid`  
- Render a title based on the current state:  
	- "3D Models" on the main page  
	- Category name on category pages  
	- "Search results for '[SEARCH]'" when a search is active  
  
CHALLENGE 2 - Show search term in input  
- Pass `search` into `SearchForm`  
- Use `defaultValue` so the search term appears in the input field  
*/