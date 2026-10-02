/*  
CHALLENGE - Link Component
- Change all anchor elements to Link components  
- Update all `href` attributes to use routes

DOCS:
- https://nextjs.org/docs/app/api-reference/components/link
*/


import Image from 'next/image'
import NavLink from './NavLink'


export default function NavBar(){
  
  return (
    <header className="w-full bg-white">
      <nav className="flex justify-between px-6 py-4 pr-2">
        <NavLink href='/'>
          <div className="relative cursor-pointer">

            <Image
              src="/img/printforge-logo.svg"
              alt="PrintForge Logo"
              className="w-[200px] h-auto hidden md:block"
              width={200}
              height={42}
            />

            <Image
              src="/img/printforge-logo-icon.svg"
              alt="PrintForge Logo"
              className="w-[40px] h-auto block md:hidden"
              width={40}
              height={35}
            />
          </div>
        </NavLink>
        <ul className="flex items-center gap-1.5">
          <NavLink href='/3d-models' >3D Models</NavLink>
          <NavLink href='/about'>About</NavLink>
        </ul>
      </nav>
    </header>
  )
}

/*  
CHALLENGE - NavLink Component  
- Create a `NavLink.tsx` component  
- Accept `href` and `children` as props  
- Move one of the `<li>` elements from `Navbar.tsx` into the component  
- Replace the hardcoded values with props  
- Use `NavLink` inside `Navbar.tsx`
  
DOCS:
- https://react.dev/learn/passing-props-to-a-component#passing-props-to-a-component 
*/