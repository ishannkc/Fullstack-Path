'use client'

import SearchForm from '@/components/SearchForm'
import ModelsGrid from '@/components/ModelsGrid'
import type { Model } from '@/types'
import {useTransition} from 'react'
import PaginationControls from './PaginationControls'
/*
CHALLENGE - Active PaginationButtons
1. Accept the `currentPage` prop  
2. Pass `currentPage` down into `PaginationControls`  
3. In `PaginationControls`, compare each page number to `currentPage`  
4. Pass an `isActive` prop into each `PaginationButton`  
5. In `PaginationButton`, use `isActive` to apply active styling  
  
The active page button should use the same orange styling pattern as our active sort buttons.  
*/

export default function ModelsBrowser({search, models, categoryName, totalPages, currentPage}:{
  search?:any,
  models:Model[],
  categoryName?:string,
  totalPages:number
  currentPage:number
}){

  const [isPending, startTransition] = useTransition()

  return (
    <div>
      <SearchForm 
      startTransition = {startTransition}
      search={search}/>
      <ModelsGrid 
      categoryName={categoryName}
      isPending = {isPending}
      startTransition = {startTransition}
      search={search} models={models}/>

      <PaginationControls 
        totalPages = {totalPages}
        currentPage = {currentPage}
      />
    </div>
  )
}