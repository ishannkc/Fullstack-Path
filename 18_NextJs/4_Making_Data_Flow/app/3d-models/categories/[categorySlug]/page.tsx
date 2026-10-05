import ModelsBrowser from '@/components/ModelsBrowser'
import ModelsGrid from '@/components/ModelsGrid'
import { getCategoryBySlug } from '@/lib/categories'
import { getModels } from '@/lib/models'


/*
CHALLENGE — Add sorting to category pages

Update `getModelsByCategorySlug()` so that the sort buttons work here too.

You’ll need to:

In `page.tsx`:
1. Extract `sort` from the URL
2. Pass `sort` into `getModelsByCategorySlug()`

In `getModelsByCategorySlug()`:
1. Accept a `sort` parameter
2. Add an `ORDER BY` clause based on that value
3. Make sure it works alongside the existing `WHERE` clause

Hint:
We’ve already done this in `getModels()` and in the `/3d-models` page — feel free to refer back!
*/

export default async function CategoryPage({params,searchParams}:{
  params:Promise <{categorySlug:string}>, searchParams: Promise<{sort?:string}>
}){
  const {categorySlug} = await params
  const sort = (await searchParams).sort?.toLowerCase() || ''
  const category = await getModels({categorySlug, sort})
  const title = await getCategoryBySlug(categorySlug)
  
  return (
    <ModelsBrowser
    categoryName = {title.name}
    models={category} />
  )
}