/*
CHALLENGE - Handle non-numeric page params

1. Store the raw page value from `searchParams.page`

2. Convert that raw value into a number

3. Set the final `page` value so that:
   - if no page param was provided, page defaults to 1
   - if the page param cannot be converted into a number, page becomes 0
   - otherwise, page becomes the parsed number

4. Test the URL:
   /3d-models?page=abc

It should now trigger the existing redirect logic from the previous scrim.
*/


export function getQueryParams(searchParams:{search?:string, sort?:string, page?:string}){
    const sort =  searchParams.sort?.toLowerCase() || ''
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

 return {search, sort, page}

}