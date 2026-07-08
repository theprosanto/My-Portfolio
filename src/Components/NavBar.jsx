import React from 'react'
import Container from './Container'

import logo from '../assets/theprosantologo.png'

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
            <button className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded'>Hire Me</button>
        </div>
      </Container>
    </div>
  )
}

export default NavBar