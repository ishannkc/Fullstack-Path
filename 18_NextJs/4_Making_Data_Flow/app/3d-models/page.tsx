import SearchForm from '@/components/SearchForm'
import ModelsGrid from '@/components/ModelsGrid'

export default function ModelsPage(){
  return (
    <div>
      <SearchForm/>
      <ModelsGrid/>
    </div>
  )
}

/*
CHALLENGE - 3D Models Category Page
- Create `app/3d-models/categories/[categorySlug]/page.tsx`
- Render a `ModelGrid` on the page
  
DOCS:
- https://nextjs.org/docs/app/getting-started/layouts-and-pages#nesting-layouts
- https://nextjs.org/docs/app/getting-started/layouts-and-pages#creating-a-dynamic-segment
*/