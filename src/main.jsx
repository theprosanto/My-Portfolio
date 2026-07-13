import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NavBar from './Components/NavBar'
import Banner from './Components/Banner'
import AboutMe from './Components/AboutMe'
import MySkills from './Components/MySkills'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavBar/>
    <Banner/>
    <AboutMe/>
    <MySkills/>
  </StrictMode>,
)
