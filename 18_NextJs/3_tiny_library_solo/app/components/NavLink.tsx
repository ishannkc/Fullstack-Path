import type { NavLinkProps } from "@/types"
import Link from "next/link"

function NavLink({href, isActive, children} :NavLinkProps) {
  return (
    <Link href={href} 
        className={`px-4 py-2  transition-colors rounded-md cursor-pointer hover:text-[#f97316] ${isActive ? 'text-[#f97316]': 'text-gray-700' }`}
    >{children}</Link>
  )
}

export default NavLink