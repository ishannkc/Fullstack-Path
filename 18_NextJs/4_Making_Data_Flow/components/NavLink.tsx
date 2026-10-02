'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
/*  
CHALLENGE - Active NavLink  
- Turn `NavLink.tsx` into a client component  
- Use the `usePathname` hook to get the current route  
- Compare the current route with the link’s `href`  
  (Hint: some routes might include additional segments, like `/3d-models/123`)
- If applicable, apply the class `text-orange-400` to style the active link 

DOCS: https://nextjs.org/docs/app/api-reference/functions/use-pathname
*/

export default function NavLink({href, children}:{
  href:string,
  children:React.ReactNode
 
}){
      const pathname = usePathname()
  return (
    <li className="text-sm uppercase">
      <Link className={`px-4 py-2 transition-colors rounded-md cursor-pointer hover:text-orange-400 ${pathname.startsWith(href) ? 'text-orange-400' : 'text-gray-700'}`}
        href={href}
        >{children}</Link>
    </li>
  )
}