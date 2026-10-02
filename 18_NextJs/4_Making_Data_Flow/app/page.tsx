import Image from 'next/image';
import Link from 'next/link'

/*  
CHALLENGE - Next Image Component  
- Replace all `<img>` elements with Next’s `Image` component
- Add `width` and `height` props to each image
	- Home - `/page.tsx` (1206x1201)
	- About - `/about/page.tsx`  (724x724)
	- Single - `/3d-models/[id]/page.tsx` (500x500)
	- `ModelCard.tsx` (300x300)
	- `Navbar.tsx` Logo (200x42)
	- `Navbar.tsx` Logo Icon (40x35)
	  
DOCS:
- https://nextjs.org/docs/app/getting-started/images
*/

export default function Home() {
  return (
    <main>
      <section className="flex flex-col-reverse items-center justify-between gap-8 px-6 py-12 mx-auto md:flex-row max-w-7xl">
        <div className="flex-1 space-y-6">
          <p className="hidden text-sm text-gray-600 uppercase md:block">
            Your go-to platform for 3D printing files
          </p>
          <h1 className="text-4xl font-bold md:text-5xl">
            Discover what's possible with 3D Printing
          </h1>
          <p className="text-lg text-gray-600">
            Join our community of creators and explore a vast
            library of user-submitted models.
          </p>

          <div className="flex gap-4">
            <Link
              href="/3d-models"
              className="px-6 py-3 text-black transition duration-100 bg-white border-2 border-black hover:bg-black hover:text-white"
            >
              Browse Models
            </Link>
          </div>
        </div>
        <Image src="/img/hero-image.png" className="w-[350px] h-auto rounded-lg" alt="Hero Image"
                width={1206}
                height={1201}
        />
      </section>
    </main>
  );
}
