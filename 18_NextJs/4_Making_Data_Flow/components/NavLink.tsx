import { NavLinkProps } from '@/types'
import Link from 'next/link'

function NavLink({href, children}:NavLinkProps) {
  return (
    <li className="text-sm uppercase">
            <Link className="px-4 py-2 transition-colors rounded-md cursor-pointer hover:text-orange-400 text-gray-700"
              href={href}>{children}</Link>
          </li>
    )
}

export default NavLink