/*
CHALLENGE - Render the correct number of pagination buttons
1. Accept a `totalPages` prop.
2. Use `totalPages` to create an array of page numbers.
   For example, if totalPages is 5, we want:
   [1, 2, 3, 4, 5]
3. Map over that array.
4. For each page number, render a PaginationButton.
5. Pass the page number into PaginationButton using the `page` prop.
6. Don't forget to add a key!
*/
import PaginationButton from "./PaginationButton";

export default function PaginationControls({totalPages}:{totalPages:number}){
  const pageNumbers = []
  for(let i=0; i< totalPages; i++){
    pageNumbers.push(i+1)
  }

  
  return (
    <div className="flex justify-center gap-1">  

      {pageNumbers.map((pageNumber:number)=>(
        <PaginationButton page={pageNumber} key={pageNumber}/>
  ))}
     
    </div>
  )
}