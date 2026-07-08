import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";



import MyImage from '../assets/myimage.jpg'
import Container from './Container'

const Banner = () => {
  return (
    <div>
        <Container>
            <div className='flex justify-between items-center pt-20'>
                <div>
                    <h3 className='font-semibold text-xl'>Hi,I'm</h3>
                    <h1 className='text-7xl font-bold py-3'><span className='text-amber-600'>Prosanto</span> Biswas</h1>
                    <h2 className='text-4xl font-semibold'>Web Developer |</h2>
                    <p className='text-2xl py-8'>I build Responsive and User-Friendly Websites <br /> that help businesses succeed online.</p>
                    <div className='flex gap-4'>
                        <button className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600'>View Project</button>
                        <button className='bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600'>Contact Me</button>
                    </div>
                    <div className='flex gap-6 mt-6 text-2xl'>
                        <FaGithub />
                        <FaLinkedin />
                        <FaFacebookSquare />
                        <FaInstagram />
                    </div>
                </div>
                <div>
                    <img src={MyImage} alt="My Image" width="400" height="400" />
                </div>
            </div>
        </Container>
    </div>
  )
}

export default Banner
