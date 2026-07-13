import React from 'react'
import Container from './Container'
import { IoMdPerson } from "react-icons/io";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaPhoneVolume } from "react-icons/fa6";



const AboutMe = () => {
  return (
    <div>
      <Container>
        <div className='text-center pt-20'>
            <h1 className='text-xl'>-- ABOUT ME --</h1>
            <h2 className='text-4xl font-bold pb-10'>Get to Know Me</h2>
            <p>I am a passionate web developer with a strong foundation in both frontend and backend technologies. I love creating beautiful, functional, and user-friendly websites that provide an excellent user experience.</p>
        </div>
            <div>
                <div className='flex items-center gap-4'>
                    <IoMdPerson className='text-3xl' />
                    <div>
                        <h3 className='font-semibold'>Name</h3>
                        <p>Prosanto Biswas</p>
                    </div>
                </div>
                <div className='flex items-center gap-4'>
                    <MdOutlineMailOutline className='text-3xl' />
                    <div>
                        <h3 className='font-semibold'>Email</h3>
                        <p>theprosanto@gmail.com</p>
                    </div>
                </div>
                <div className='flex items-center gap-4'>
                    <FaPhoneVolume className='text-2xl' />
                    <div>
                        <h3 className='font-semibold'>Phone</h3>
                        <p>+8801300-841020</p>
                    </div>
                </div>
            </div>
      </Container>
    </div>
  )
}

export default AboutMe
