import React from 'react'
import Header from './components/header'
import Entry from './components/entry'
import data from './data/data'

function App() {

  const dataElement = data.map(item => {
    return <Entry 
                key = {item.id}
                item = {item} // will provide all the elements from the index(item)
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