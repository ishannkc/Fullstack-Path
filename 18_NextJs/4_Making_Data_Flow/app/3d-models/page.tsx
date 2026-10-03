import SearchForm from '@/components/SearchForm'
import ModelsGrid from '@/components/ModelsGrid'
import { getModels } from '@/lib/models'
import { ModelProps } from '@/types'

export default async function ModelsPage(){
  const models:ModelProps[] = await getModels()
  return (
    <div>
      <SearchForm/>
      <ModelsGrid models = {models}/>
    </div>
  )
}

/*
CHALLENGE - Use `getModels()` to start wiring model data into the app.

1. Import `getModels` from `@/lib/models`
2. Fetch the models in the page (remember to await!)
3. Pass them into `ModelsGrid` (accept and type the prop)
4. Inside `ModelsGrid`, map over the models and render a `ModelCard` for each one

You do not need to worry about every `ModelCard` detail just yet — the goal here is 52 of the same Articulated Dragon ModelCards
*/