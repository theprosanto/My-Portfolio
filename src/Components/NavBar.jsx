import React from 'react'
import Container from './Container'

import logo from '../assets/theprosantologo.png'
import { MdOutlineFileDownload } from "react-icons/md";


const NavBar = () => {
  return (
    <div>
      <Container>
        <div className='flex items-center justify-between pt-5'>
            <img src={logo} alt="Logo" width="250" height="250"/>
            <ul className='flex space-x-9'>
                <li>Home</li>
                <li>About</li>
                <li>Work</li>
                <li>Project</li>
                <li>Skills</li>
                <li>Contact</li>
            </ul>
            <div className='flex items-center bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded gap-1'>
              <MdOutlineFileDownload className='text-xl' />
              <button className=''><a href="src/assets/Resume.pdf" target="_blank" rel="noopener noreferrer">RESUME</a></button>
            </div>
        </div>
      </Container>
    </div>
  )
}

export default NavBar