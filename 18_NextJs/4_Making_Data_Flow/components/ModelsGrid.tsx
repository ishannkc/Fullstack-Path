import ModelCard from '@/components/ModelCard'
import type {Model} from '@/types'
import SortControls from './SortControls'

/*
CHALLENGE - Show the current category name in the page title

Right now, the heading always says "3D Models". Your task is to update it so category pages show the current category name instead.

1. In `lib/categories.ts`, write a new `getCategoryBySlug()` function
   - It should take a `categorySlug`
   - It should return a single category where the `slug` matches

2. In `3d-models/categories/[categorySlug]/page.tsx`
   - Call `getCategoryBySlug()`
   - Pass the category name into `ModelsGrid`

3. In `ModelsGrid.tsx`
   - Accept an optional `categoryName` prop
   - Use it for the heading
   - If there is no `categoryName`, fall back to "3D Models"
*/

export default function ModelsGrid({models, categoryName, search}:{models:Model[], categoryName?: string, search?:string}){
  let title = '3D Models'
  if(categoryName)
    title = categoryName
  if(search)
    title = `Search results for "${search}"`
  return (
    <div className="container px-4 py-8 mx-auto">
      <div className="flex flex-col gap-2 md:flex-row md:justify-between mb-8">
        <h1 className="mb-8 text-3xl font-bold">{title}</h1>
        <SortControls/>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        
        {models.map((model)=>(
          <ModelCard
            key={model.id}
            model={model}
          />
        ))}

      </div>
    </div>
  )
}