import Link from "next/link";
import Image from "next/image";
import homeImg from '../public/hero-image.png'

export default function Home (){
  return (
<main className="basis-full">

  <section className="grid grid-cols-2 items-center gap-x-8 px-12 py-16">

  <div className="col-start-1 row-start-1 max-w-sm self-end">
    <h3 className="mb-3 text-[11px] font-medium uppercase">Browse Books</h3>
    <h1 className="text-4xl font-bold leading-tight">Find your next favourite book</h1>
    <p className="mt-3 text-lg font-normal leading-snug">Tiny Library is a cosy corner of the web where readers discover hand‑picked titles across every genre, from timeless classics to hidden indie gems.</p>
  </div>

  <Image className="col-start-2 row-span-2 row-start-1 h-auto w-[360px] justify-self-end" src={homeImg} alt="home page image " loading="eager"/>
  
    <Link className="col-start-1 row-start-2 mt-10 self-start justify-self-start border border-neutral-900 px-3 py-2.5 text-sm font-semibold uppercase transition-colors hover:bg-neutral-900 hover:text-white" href='/books'>BROWSE BOOKS</Link>
  </section>
  </main>
  )
  
}