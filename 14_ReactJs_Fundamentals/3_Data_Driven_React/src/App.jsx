import React from 'react'
import Header from './components/header'
import Entry from './components/entry'
import data from './data/data'

/**
 * Challenge:
 * - import the array of data from data.js
 * - map over the array to create an <Entry /> component
 *   for every item in the data array.
 * - display the array of Entry components in place of the current
 *   hard-coded <Entry /> instance.
 */



function App() {

  const dataElement = data.map(item => {
    return <Entry 
                key = {item.id}
                img = {
                              {
                               src: item.img.src,
                               alt: item.img.alt
                              }
                        }
                  img_marker = {item.marker}
                  country = {item.country}
                  googleMapsLink = {item.googleMapsLink}
                  title = {item.title}
                  dates = {item.dates}
                  text = {item.text}
                        />
  })

  return (
    <>  
    <div className="card">
      <Header/>

      {dataElement}

    </div>
    </>
  )
}

export default App