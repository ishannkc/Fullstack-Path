'use client'

import Image from "next/image";
import logoImg from '../../public/tinylibrary-logo.png'
import Link from "next/link";
import NavLink from "./NavLink";
import { usePathname } from "next/navigation";

export default function Navbar(){
    const pathName = usePathname()
    return(
        <header className="w-full bg-white">
          <nav className="flex justify-between">
        <Link href='/'>
        <div  className="relative cursor-pointer">
            {/* desktop logo */}
          <Image  className="w-[200px] h-auto hidden md:block" src={logoImg} alt="tiny library logo" loading="eager"/>

          {/* mobile logo */}
                 <Image  className="w-[40px] h-auto block md:hidden" src={logoImg} alt="tiny library logo" loading="eager"/>

        </div>
        </Link>

          <ul className="flex items-center gap-2.5">

            <NavLink href='/books' isActive={pathName.startsWith('/books') }>BOOKS</NavLink>

            { pathName === '/about/contact' ? <NavLink href = '/about' isActive={pathName.startsWith('/about')}>ABOUT : CONTACT</NavLink>
                :
                <NavLink href = '/about' isActive={pathName.startsWith('/about')}>ABOUT</NavLink>    
        }
            
          </ul>
          </nav>
        </header>
    )
}