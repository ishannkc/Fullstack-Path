import React from 'react'

function Entry(props) {
  return (
     <div className="entry">
      <img className="entry-image" src={props.item.img.src} alt={props.item.img.alt} />
      <div className="entry-content">
        <div className="entry-location">
          <img src={props.item.imgMarker}  />
          <h2>{props.item.country}</h2>
          <a href={props.item.googleMapsLink} target="_blank" rel="noreferrer">View on Google Maps</a>
        </div>
        <h1 className="entry-title">{props.item.title}</h1>
        <p className="entry-date">{props.item.dates}</p>
        <p className="entry-description">{props.item.text}</p>
      </div>
    </div>
  )
}

export default Entry

