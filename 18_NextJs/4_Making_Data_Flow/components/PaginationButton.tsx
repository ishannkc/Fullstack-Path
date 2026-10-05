/*
CHALLENGE
- Make `PaginationButton` a client component
- Get the `pathname`, `searchParams` and `router`
- Create a `handlePageChange` function
  - Set the `page` query parameter to this button's page number  
  - Push the updated URL
- Attach `handlePageChange` to the button's `onClick`
*/
'use client'

import { usePathname, useSearchParams,useRouter } from "next/navigation"


export default function PaginationButton({page}:{
  page:number
}){
     const pathname = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()
    function handleClick(){
        const urlSearchParams = new URLSearchParams(searchParams.toString())
        urlSearchParams.set('page', page.toString())
        const url = `${pathname}?${urlSearchParams.toString()}`
        router.push(url)
    }
   
  return (
    <button 
    onClick={handleClick}
    className="px-3 py-1.5 text-sm rounded-md border cursor-pointer border-gray-300 text-gray-700 hover:bg-gray-100">  
      {page}  
    </button>
  )
}