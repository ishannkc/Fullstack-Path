'use client'

import SearchForm from '@/components/SearchForm'
import ModelsGrid from '@/components/ModelsGrid'
import type { Model } from '@/types'
import {useTransition} from 'react'
import PaginationControls from './PaginationControls'

export default function ModelsBrowser({search, models, categoryName, totalPages}:{
  search?:any,
  models:Model[],
  categoryName?:string,
  totalPages:number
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
      />
    </div>
  )
}