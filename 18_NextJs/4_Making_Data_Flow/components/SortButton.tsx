'use client'
import { usePathname, useRouter,useSearchParams } from 'next/navigation'
import  { ReactNode } from 'react'

function SortButton({children, sortType}:{children:ReactNode, sortType:string}) {
    const pathname = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()
    const isActive = searchParams.get('sort') === sortType
/*  
  CHALLENGE  
  Inside `handleSort()`
  1. Use `urlSearchParams.set()` to set the `sort` parameter  
  2. Update the `url` variable so it uses the full updated query string  
  3. Make sure any existing parameters, like `search`, stay in the URL  
  */
    function handleSort(sortType:string){
        const urlSearchParams = new URLSearchParams(searchParams.toString())
        urlSearchParams.set('sort', `${sortType}`)
        const url = `${pathname}?${urlSearchParams}`
        router.push(url)
    }
  return (
    <button
    onClick={()=>handleSort(sortType)}
        className={`px-3 py-1.5 text-sm rounded-full border cursor-pointer ${isActive ? 'text-white bg-orange-400 border-orange-400': 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}
      >
        {children}
      </button>
  )
}

export default SortButton