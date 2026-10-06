import PaginationButton from "./PaginationButton";

export default function PaginationControls({totalPages, currentPage}:{totalPages:number, currentPage:number}){
  const pageNumbers = []
  for(let i=0; i< totalPages; i++){
    pageNumbers.push(i+1)
  }



  
  return (
    <div className="flex justify-center gap-1">  

      {pageNumbers.map((pageNumber:number)=>(
        <PaginationButton page={pageNumber} key={pageNumber}
          isActive = {pageNumber === currentPage}
        />
  ))}
     
    </div>
  )
}