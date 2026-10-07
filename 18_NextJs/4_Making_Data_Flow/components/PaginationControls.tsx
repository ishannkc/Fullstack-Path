import PaginationButton from "./PaginationButton";

export default function PaginationControls({totalPages, currentPage}:{totalPages:number, currentPage:number}){
  const pagesToShow = new Set<number>()

  pagesToShow.add(currentPage)
  pagesToShow.add(currentPage - 1)
  pagesToShow.add(currentPage + 1)

  const visiblePages = Array.from(pagesToShow)
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b)

  const showFirst = !visiblePages.includes(1)
  const showLast = !visiblePages.includes(totalPages)

  return (
    <div className="flex justify-center gap-1">
      {showFirst && <PaginationButton page={1} label="<<" />}
      {visiblePages.map((page) => (
        <PaginationButton
          key={page}
          page={page}
          isActive={page === currentPage}
        />
      ))}
      {showLast && <PaginationButton page={totalPages} label=">>" />}
    </div>
  )
}

