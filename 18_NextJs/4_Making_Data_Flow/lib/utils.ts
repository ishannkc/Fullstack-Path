/*
CHALLENGE - Handle invalid sort params

1. In `lib/utils`, store the raw sort value from `searchParams.sort`
   - Make sure it is lowercased if it exists

2. Set the final `sort` value so that:
   - if no sort param was provided, sort defaults to an empty string
   - if the sort param is one of the valid options, use that value
   - otherwise, sort becomes null

3. The valid sort options are:
   - alpha
   - popular
   - recent

4. Back in `3d-models/page.tsx`, update the existing redirect check
   so that invalid sort values also redirect back to:
   /3d-models

5. Test the URL:
   /3d-models?sort=banana
*/ 


export function getQueryParams(searchParams:{search?:string, sort?:string, page?:string}){
   //  const sort =  searchParams.sort?.toLowerCase() || ''
  const search =  searchParams.search?.toLowerCase().trim() || ''
//   const page =  Number(searchParams.page) || 1
   const rawPage = searchParams.page
   let page
   if(rawPage === undefined){
      page = 1
   } else {
      const parsedPage = Number(rawPage)
      page = Number.isNaN(parsedPage) ? 0 : parsedPage
   }

   const rawSortValue = searchParams.sort?.toLowerCase()
   let sort
   if(rawSortValue === undefined){
      sort = ''
   } else {
      sort = ['a-z', 'popular', 'recent'].includes(rawSortValue) ? rawSortValue : null
   }

 return {search, sort, page}

}