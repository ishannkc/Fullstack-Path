import SortButton from '@/components/SortButton'

/*  
CHALLENGE  
Update the buttons so each one pushes a different sort value:

- A-Z → sort=alpha  
- Popular → sort=popular  
- Most Recent → sort=recent  

You can pass the sort value into your handler however you like
*/

export default function SortControls() {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">Sort by:</span>

      <SortButton sortType='a-z'>A-Z</SortButton>
      <SortButton sortType='popular'>Popular</SortButton>
      <SortButton sortType='recent'>Recent</SortButton>
      

    </div>
  )
}