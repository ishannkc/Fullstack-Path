'use client'
import { usePathname, useRouter } from 'next/navigation'
import  { ReactNode } from 'react'

function SortButton({children, sortType}:{children:ReactNode, sortType:string}) {
    const pathname = usePathname()
    const router = useRouter()

    function handleSort(sortType:string){
        const url = `${pathname}?sort=${sortType}`
        router.push(url)
    }
  return (
    <button
    onClick={()=>handleSort(sortType)}
        className={"px-3 py-1.5 text-sm rounded-full border cursor-pointer border-gray-300 text-gray-700 hover:bg-gray-100"}
      >
        {children}
      </button>
  )
}

export default SortButton