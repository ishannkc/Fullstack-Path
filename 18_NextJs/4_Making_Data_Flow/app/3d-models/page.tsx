import {getModels} from '@/lib/models'
import ModelsBrowser from '@/components/ModelsBrowser'
/*  
CHALLENGE  

Here in `page.tsx`:
1. Add `page` to the `searchParams` type.  
2. Read `page` from `searchParams`.  
3. Clean it up like we did with `search` and `sort`.  
   But remember, `page` needs to be a number.  
4. If there is no page in the URL, default to page 1.  
5. Pass `page` and `modelsPerPage` into `getModels()`.  

Then, in lib/models.ts:  
6. Update `getModels()` so it accepts `page` and
   `modelsPerPage` in its object argument.  
   
*/

export default async function ModelsPage({searchParams}:{
  searchParams:Promise<{search?:string, sort?:string, page?:number}>
}){

  const search = (await searchParams).search?.toLowerCase() || ''
  const sort = (await searchParams).sort?.toLowerCase() || ''
  const page = (await searchParams).page || 1

    const modelsPerPage = 4

  const models = await getModels({search, sort, page, modelsPerPage})

  
  return (
    <ModelsBrowser search={search}
                  models={models}
    />
  )
}

