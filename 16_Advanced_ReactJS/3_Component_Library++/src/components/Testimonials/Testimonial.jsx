import React, { useContext } from 'react'
import WithPic from './WithPic'
import WithoutPic from './WithoutPic'
import { PageContext } from '../../App'

function Testimonial() {
  const {page, setPage} = useContext(PageContext)
  return (
    <div className="testimonial">
      <WithPic/>
      <WithoutPic/>
      <button className="home-btn" onClick={()=>setPage('Home')}>Home</button>
    </div>
  )
}

export default Testimonial