'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'

/*  
CHALLENGE - Fix the "All" link active state
  
Right now, the "All" link is always marked as active.ß
  
We need a way for some links to only be active on an exact match,
while others can stay active for nested routes.
  
Update `NavLink` so that it can handle both of these cases.
  
Then, use that behaviour to fix the "All" link.

// Hint: not every link should use the same "active" check
*/


export default function NavLink({href, children, exact}:{
  href:string,
  children:React.ReactNode
  exact?:boolean
}){

  const pathname = usePathname()
  const isActive = exact ? pathname === href : pathname.startsWith(href)

  return (
    <li className="text-sm uppercase">
      <Link className={`px-4 py-2 transition-colors rounded-md cursor-pointer hover:text-orange-400 ${isActive ? 'text-orange-400' : 'text-gray-700'}`}
        href={href}>{children}</Link>
    </li>
  )
}