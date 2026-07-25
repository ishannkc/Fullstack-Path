import React from 'react'
import WithPic from './WithPic'
import WithoutPic from './WithoutPic'

function Testimonial() {
  return (
    <div className="testimonial">
      <WithPic/>
      <WithoutPic/>
    </div>
  )
}

export default Testimonial