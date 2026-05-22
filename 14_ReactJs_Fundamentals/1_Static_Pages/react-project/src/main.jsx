import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App, {Page} from './App.jsx'


const root = createRoot(document.getElementById('root'))

root.render(
  <div>
    <App/>
    <Page/>
  </div>
  
)
