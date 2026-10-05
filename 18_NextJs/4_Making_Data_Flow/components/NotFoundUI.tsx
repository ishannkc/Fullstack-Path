/*
CHALLENGE - Create a reusable NotFoundUI component
1. Move the existing not-found UI into this new component
2. Make the following pieces dynamic using props
   - title
   - subtitle
   - link_text
   - link_href
3. Go back to the root not-found.tsx file
   and render NotFoundUI with the original page content

*/

import Link from "next/link"
import { ReactNode } from "react"

function NotFoundUI({title, subtitle, link_href, link_text}:{title:ReactNode, subtitle:ReactNode, link_href:string, link_text:ReactNode}) {
  return (
    <main className="flex flex-col items-center justify-center gap-2 mt-10">
      <span className="mt-10 text-7xl">🙈</span>
      <h1 className="text-4xl font-semibold">{title}</h1>
      <p>{subtitle}</p>
      <Link
        href={link_href}
        className="border-2 border-orange-400 px-3 py-3 rounded-lg text-orange-400 font-semibold"
      >
	      {link_text}
      </Link>
  </main>
  )
}

export default NotFoundUI

