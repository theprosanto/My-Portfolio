import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NavBar from './Components/NavBar'
import Banner from './Components/Banner'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavBar/>
    <Banner/>
  </StrictMode>,
)
