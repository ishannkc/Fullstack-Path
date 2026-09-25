import Link from "next/link"
import type { NavLinkProps } from "@/app/types"

export default function NavLink({ href, children, isActive }: NavLinkProps) {
  //  console.log("Navlink: ", `${typeof window === 'undefined' ? 'Server' : 'Client'} component`)
  return (
    <li className="text-sm uppercase">
      <Link
        href={href}
        className={`px-4 py-2  transition-colors rounded-md cursor-pointer hover:text-[#f97316] ${isActive ? 'text-[#f97316]': 'text-gray-700' }`}
      
      >{children}</Link>
    </li>
  )
}