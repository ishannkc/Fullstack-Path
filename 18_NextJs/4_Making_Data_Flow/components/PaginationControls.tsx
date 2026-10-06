/*
CHALLENGE
1. Create a new `PaginationButton` component. It should:
- accept a `page` prop
- render a button
- display the page number inside the button
  
2. Render 5 `PaginationButton`s in the `PaginationControls` component
*/

import PaginationButton from "./PaginationButton";

export default function PaginationControls({totalPages}:{totalPages:number}){
  return (
    <div className="flex justify-center gap-1">  

      <PaginationButton page={1}/>
      <PaginationButton page={2}/>
      <PaginationButton page={3}/>
      <PaginationButton page={4}/>
      <PaginationButton page={5}/>
     
    </div>
  )
}