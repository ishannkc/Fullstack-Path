import Link from "next/link"
import aboutImg from '../../public/hero-image-square.png'
import logoImg from '../../public/tinylibrary-logo.png'
import Image from "next/image"
import { IoLayersOutline } from "react-icons/io5";
import { CiGlobe, CiFlag1 } from "react-icons/ci"

function About() {
  return (
   <main className="basis-full">
    <section className="grid grid-cols-[280px_260px] grid-rows-[1fr_auto_auto_auto_auto_1fr] justify-center gap-x-11 border-b border-neutral-200 px-10 py-12">
        <h3 className="col-start-2 row-start-2 text-xs font-medium uppercase tracking-wide">About Tiny Library</h3>
        <h1 className="col-start-2 row-start-3 mt-3 text-3xl font-bold leading-tight">Small shelf, big impact</h1>
        <p className="col-start-2 row-start-4 mt-3 text-base font-normal leading-snug">Tiny Library started as a simple idea: make it easier for curious readers to actually find books they’ll love, not just scroll endless lists. Every title here is chosen with care, not algorithms.</p>

        <Link className="col-start-2 row-start-5 mt-8 justify-self-center border border-neutral-900 px-3 py-2 text-xs font-semibold uppercase transition-colors hover:bg-neutral-900 hover:text-white" href='/about/contact'>Contact Us</Link>

        <Image className="col-start-1 row-span-6 row-start-1 h-auto w-[280px]" src={aboutImg} alt="about page image" loading="eager"/>
    </section>

    <section className="grid grid-cols-3 border-b border-neutral-200 px-14 py-8">

        <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 self-start pr-4">
            <IoLayersOutline className="text-lg" />
            <h3 className="font-[family-name:var(--font-heading)] text-[15px] font-bold">Curated, not crowded</h3>
            <p className="col-span-2 mt-2 text-[10px] font-normal leading-snug">Tiny Library keeps the catalogue intentionally small so every book feels like a recommendation.</p>
        </div>

        <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 self-start border-l border-neutral-400 px-4">
            <CiGlobe className="text-lg" />
            <h3 className="font-[family-name:var(--font-heading)] text-[15px] font-bold">Easy to browse</h3>
            <p className="col-span-2 mt-2 text-[10px] font-normal leading-snug">Clear categories and simple descriptions make it quick to choose what you actually want to read next.</p>
        </div>
        <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 self-start border-l border-neutral-400 pl-4">
            <CiFlag1 className="text-lg" />
            <h3 className="font-[family-name:var(--font-heading)] text-[15px] font-bold">Readers first</h3>
            <p className="col-span-2 mt-2 text-[10px] font-normal leading-snug">Every part of Tiny Library is designed to help you spend less time searching and more time reading.</p>
        </div>
    </section>
    <section className="mx-auto max-w-[360px] py-3">
        <div>
        <h1 className="text-3xl font-bold leading-tight">Our ethos</h1>
        <p className="mt-1 text-base font-normal leading-snug">At Tiny Library, we believe a good book shouldn’t be hard to find. Our ethos is to create a small, carefully curated space where every title earns its place on the shelf and readers can trust that anything they pick up is worth their time.</p>
        </div>

        <div className="mx-auto my-6 h-px w-28 bg-neutral-300">

        </div>
        <div className="text-base font-normal leading-snug">
            Instead of overwhelming you with thousands of options, Tiny Library focuses on a modest collection that feels personal and approachable. We want readers to feel like they’ve stepped into a cosy, well‑loved library where someone has already done the hard work of sorting through the noise.
            <Image className="mx-auto mt-12 mb-10 block h-auto w-[90px]" src={logoImg} alt="tiny library logo" loading="eager"/>
        </div>
    </section>
    
   </main>
  )
}

export default About