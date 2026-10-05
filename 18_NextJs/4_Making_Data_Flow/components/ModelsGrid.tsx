import ModelCard from '@/components/ModelCard'
import SortControls from '@/components/SortControls'
import type { Model } from '@/types'
import LoadingUI from '@/components/LoadingUI'
import NotFoundUI from '@/components/NotFoundUI'
import type {TransitionStartFunction} from 'react'

/*
CHALLENGE - Handle no search results
1. Keep the isPending check first
   - If isPending is true, show LoadingUI
3. If isPending is false, check whether the models array has any models inside it
4. If there are models:
   - render the existing grid
5. If there are no models:
   - render the NotFoundUI component instead
6. Customise the NotFoundUI content for this situation
*/

export default function ModelsGrid({models, categoryName, search, isPending, startTransition}:{
  models:Model[],
  categoryName?:string,
  search?:string,
  isPending:boolean,
  startTransition:TransitionStartFunction
}){

  let title = "3D Models"
  if (categoryName) title = categoryName
  if (search) title = `Search results for "${search}"`
  return (
    <div className="container px-4 py-8 mx-auto">
      <div className="flex flex-col gap-2 md:flex-row md:justify-between mb-8">
        <h1 className="text-3xl font-bold">{title}</h1>
        <SortControls startTransition={startTransition}/>
      </div>

      {isPending ? (
        <LoadingUI>Loading models...</LoadingUI>
      ) : models.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        
        {models.map((model)=>(
          <ModelCard
            key={model.id} 
            model={model}
          />
        ))}

      </div>
      ) : (
        <NotFoundUI
          title="No models found"
          subtitle="Try searching for something else"
          link_text="See all models"
          link_href="/3d-models"
        />
      )}

    </div>
  )
}