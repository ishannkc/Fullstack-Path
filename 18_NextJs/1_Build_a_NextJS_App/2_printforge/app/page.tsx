import logo from '../public/hero-image.png'
import Image from 'next/image'
import type { JSX } from 'react/jsx-runtime'

export default function Home():JSX.Element {
  return (
    <div className="home-container">
      <div className="title-container">
      <h2>YOUR GO-TO PLATFORM FOR 3D PRINTING FILES</h2>
        <h1>Discover what's possible with 3D printing</h1>
        <p>Join our community of creators and explore a vast library of user-submitted models.</p>
      </div>

      <div className="img-container">
        <Image src={logo} alt="image logo" />
      </div>

      <button>Browse Models</button>

    </div>
  )
}
