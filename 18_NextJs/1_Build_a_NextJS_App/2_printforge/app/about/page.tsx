import React from 'react'
import Image from 'next/image'
import logosquare from '../../public/hero-image-square.png'
import stack from '../../public/Stack.png'
import globe from '../../public/GlobeSimple.png'
import flag from '../../public/Flag.png'
import footerlogo from '../../public/Vector.png'
import type { JSX } from 'react'

function About(): JSX.Element {
  return (
    <>

      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center px-6 md:px-10 py-14 md:py-20">
        <Image
          src={logosquare}
          alt='about page image'
          className="w-full h-72 md:h-96 object-cover rounded-lg"
        />
        <div className="flex flex-col">
          <h3 className="font-['Albert_Sans'] font-medium text-xs tracking-[0.14em] uppercase text-neutral-500 mb-3">
            ABOUT PRINTFORGE
          </h3>
          <h1 className="font-['Montserrat_Alternates'] font-bold text-3xl md:text-4xl leading-tight text-neutral-900 mb-4">
            Empowering makers worldwide
          </h1>
          <p className="font-['Albert_Sans'] text-[15px] leading-relaxed text-neutral-500 whitespace-pre-line max-w-md">
            Founded in 2023, PrintForge has quickly become the go-to platform for 3D printing enthusiasts, makers, and professional designers to share and discover amazing STL files for 3D printing.

Our mission is to foster a vibrant community where creativity meets technology, enabling anyone to bring their ideas to life through 3D printing.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 md:px-10 border-t border-neutral-200">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y divide-neutral-200 md:divide-y-0 md:divide-x">
          <div className="py-8 md:py-10 md:pr-8">
            <div className="flex items-center gap-2 mb-2">
              <Image src={stack} alt='stack logo' className="w-4 h-4" />
              <h1 className="font-['Montserrat_Alternates'] font-bold text-base text-neutral-900">100K+ Models</h1>
            </div>
            <p className="font-['Albert_Sans'] text-sm leading-relaxed text-neutral-500">
              Access our vast library of community-created 3D models, from practical tools to artistic creations.
            </p>
          </div>
          <div className="py-8 md:py-10 md:px-8">
            <div className="flex items-center gap-2 mb-2">
              <Image src={globe} alt='globe logo' className="w-4 h-4" />
              <h1 className="font-['Montserrat_Alternates'] font-bold text-base text-neutral-900">Active Community</h1>
            </div>
            <p className="font-['Albert_Sans'] text-sm leading-relaxed text-neutral-500">
              Join thousands of makers who share tips, provide feedback, and collaborate on projects.
            </p>
          </div>
          <div className="py-8 md:py-10 md:pl-8">
            <div className="flex items-center gap-2 mb-2">
              <Image src={flag} alt='flag logo' className="w-4 h-4" />
              <h1 className="font-['Montserrat_Alternates'] font-bold text-base text-neutral-900">Free to Use</h1>
            </div>
            <p className="font-['Albert_Sans'] text-sm leading-relaxed text-neutral-500">
              Most models are free to download, with optional premium features for power users.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20 border-t border-neutral-200">
        <h1 className="font-['Montserrat_Alternates'] font-bold text-2xl md:text-3xl text-neutral-900 mb-5">Our vision</h1>

        <p className="font-['Albert_Sans'] text-[15px] leading-relaxed text-neutral-500 max-w-2xl">At PrintForge, we believe that 3D printing is revolutionizing the way we create, prototype, and manufacture. Our platform serves as a bridge between designers and makers, enabling the sharing of knowledge and creativity that pushes the boundaries of what's possible with 3D printing.</p>

        <br className="block w-12 border-t border-neutral-300 my-6" />
        <p className="font-['Albert_Sans'] text-[15px] leading-relaxed text-neutral-500 max-w-2xl">Whether you're a hobbyist looking for your next weekend project, an educator seeking teaching materials, or a professional designer wanting to share your creations, PrintForge provides the tools and community to support your journey in 3D printing.</p>
        <Image src={footerlogo} alt='footer logo' className="w-9 h-9 opacity-30 mt-10" />
      </section>
    </>
  )
}

export default About