import logoImg from '../../../public/tinylibrary-logo.png'
import Image from 'next/image'

function ContactPage() {
  return (
    <main className="basis-full">
        <section className="mx-auto max-w-[290px] py-10">
            <div>
                
            <h3 className="text-xs font-medium uppercase tracking-wide">ways to reach us</h3>
            <h1 className="mt-2 text-3xl font-bold leading-tight">Contact</h1>
            <ul className="mt-2 list-none">

                <li className="list-inside list-disc text-base font-normal leading-snug marker:text-neutral-900">Book suggestions: Tell us what we should add to the shelf.</li>
                <li className="list-inside list-disc text-base font-normal leading-snug marker:text-neutral-900">Corrections: Spotted an error? Let us know so we can fix it.</li>
                <li className="list-inside list-disc text-base font-normal leading-snug marker:text-neutral-900">Careers: Interested in joining Tiny Library? Send a short note and we’ll get back to you.</li>
            </ul>
            
            <p className="mt-3 text-base font-normal leading-snug">Email: hello@tinylibrary.example </p>
            <br />
            <p className="text-base font-normal leading-snug">We’re a small team, so we don’t list a phone number—email is best</p>
            </div>

           
        </section>
         <div className="border-t border-neutral-200">

            </div>

            <Image className="mx-auto mt-2 mb-6 block h-auto w-[90px]" src={logoImg} alt='tiny library logo'/>
    </main>
  )
}

export default ContactPage