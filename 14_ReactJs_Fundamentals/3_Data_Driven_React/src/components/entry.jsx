import React from 'react'

function Entry(props) {
  return (
     <div className="entry">
      <img className="entry-image" src={props.img.src} alt={props.img.alt} />
      <div className="entry-content">
        <div className="entry-location">
          <img src={props.img_marker}  />
          <h2>{props.country}</h2>
          <a href={props.googleMapsLink} target="_blank" rel="noreferrer">View on Google Maps</a>
        </div>
        <h1 className="entry-title">{props.title}</h1>
        <p className="entry-date">{props.dates}</p>
        <p className="entry-description">{props.text}</p>
      </div>
    </div>
  )
}

export default Entry

