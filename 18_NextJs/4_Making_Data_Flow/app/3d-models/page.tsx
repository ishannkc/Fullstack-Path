/*
CHALLENGE - 3D Models Home Page
- Extract the following components from `3d-models.html`:
  - `SearchForm`
  - `ModelCard` (don't forget about any Links!)
  - `ModelsGrid`
- Render them in `3d-models/page.tsx`
  
DOCS:
- https://react.dev/learn/your-first-component#defining-a-component
*/

import ModelCard from "@/components/ModelCard";
import ModelGrid from "@/components/ModelGrid";
import SearchForm from "@/components/SearchForm";

export default function ModelsPage(){
  return (
        <>
            <SearchForm/>
            <ModelGrid>
                <ModelCard/>
            </ModelGrid>
        </>
  )
}