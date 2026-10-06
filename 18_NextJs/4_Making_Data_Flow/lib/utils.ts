/*
CHALLENGE - Refactor our query param logic
1. The `getQueryParams()` function should accept an object with:
   - search
   - sort
   - page

2. Inside the function, clean up those values:
   - search should default to an empty string
   - sort should default to an empty string
   - page should become a number and default to 1

3. Return search, sort, and page as an object.

4. Back in both page files:
   - import getQueryParams
   - await searchParams once
   - pass the result into getQueryParams()
   - destructure search, sort, and page from the result

A lot of this is just copying and pasting code from both page.tsx files!
*/

export function getQueryParams(searchParams:{search?:string, sort?:string, page?:number}){
    const sort =  searchParams.sort?.toLowerCase() || ''
  const search =  searchParams.search?.toLowerCase().trim() || ''
  const page =  searchParams.page || 1

 return {search, sort, page}

}