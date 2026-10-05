import ModelCard from '@/components/ModelCard'
import type {Model} from '@/types'
import SortControls from './SortControls'
import LoadingUI from './LoadingUI'
import { TransitionStartFunction } from 'react'

/*
CHALLENGE - Pass startTransition to SortButton (yay propdrilling)
1. Pass startTransition from ModelsBrowser into ModelsGrid
2. Accept and type startTransition inside ModelsGrid
3. Pass startTransition from ModelsGrid into SortControls
4. Accept and type startTransition inside SortControls
5. Pass startTransition from SortControls into SortButton
6. Accept and type startTransition inside SortButton
*/


export default function ModelsGrid({models, categoryName, search, isPending, startTransition}:{models:Model[], categoryName?: string, search?:string, isPending?:boolean, startTransition?:TransitionStartFunction}){
  let title = '3D Models'
  if(categoryName)
    title = categoryName
  if(search)
    title = `Search results for "${search}"`
  return (
    <div className="container px-4 py-8 mx-auto">
      <div className="flex flex-col gap-2 md:flex-row md:justify-between mb-8">
        <h1 className="mb-8 text-3xl font-bold">{title}</h1>
        <SortControls
          startTransition = {startTransition}
        />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        

        {isPending ? <LoadingUI>Loading models...</LoadingUI> : 
        models.map((model)=>(
          <ModelCard
            key={model.id}
            model={model}
          />
        ))
        }
      

      </div>
    </div>
  )
}