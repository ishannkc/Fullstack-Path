import React, { createContext } from 'react'

import Badge from './components/Badges/Badge'
import Banner from './components/Banners/Banner'
import Card from './components/Cards/Card'
import Testimonial from './components/Testimonials/Testimonial'
import Toast from './components/Toast/Toast'
import ToolTipM from './components/ToolTip/ToolTipM'
import Home from './components/Home'


const PageContext = createContext()
function App() {

  const [page, setPage] = React.useState('Home')
  return (
  <main>

    <PageContext.Provider value={{page,setPage}}>
      {page === 'Home' && 
        <Home setPage={setPage}/>
      }

      {page === 'Badges' && 
        <Badge setPage={setPage}/>
      }

      {page === 'Banners' && 
        <Banner setPage={setPage}/>
      }

      {page === 'Cards' && 
        <Card setPage={setPage}/>
      }

      {page === 'Testimonials' && 
        <Testimonial setPage={setPage}/>
      }

      {page === 'Toast' && 
        <Toast setPage={setPage}/>
      }

      {page === 'ToolTip' && 
        <ToolTipM setPage={setPage}/>
      }
      </PageContext.Provider>
  </main>
  )
}

export default App
export {PageContext}