import React from 'react'
import Container from './Container'

import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";







const MySkills = () => {
  return (
    <div>

        <Container>
            <div className='text-center pt-20'>
            <h1 className='text-xl'>-- MY SKILLS --</h1>
            <h2 className='text-4xl font-bold pb-10'>My Technical Skills</h2>
        </div>
        <div>
            <div className='flex justify-between'>
                <div className='border-2 border-b-black w-35 py-4 inline-block rounded-lg text-center'>
                    <FaHtml5 className='text-6xl mx-auto text-[#f0582a]'/>
                    <h1>HTML</h1>
                </div>
                <div className='border-2 border-b-black w-35 py-4 inline-block rounded-lg text-center'>
                    <FaCss3Alt className='text-6xl mx-auto text-[#1f81d8]'/>
                    <h1>CSS</h1>
                </div>
                <div className='border-2 border-b-black w-35 py-4 inline-block rounded-lg text-center'>
                    <FaJs className='text-6xl mx-auto text-[#f8d026]'/>
                    <h1>JavaScript</h1>
                </div>
                <div className='border-2 border-b-black w-35 py-4 inline-block rounded-lg text-center'>
                    <FaReact className='text-6xl mx-auto text-[#5be9f9]'/>
                    <h1>React</h1>
                </div>
                <div className='border-2 border-b-black w-35 py-4 inline-block rounded-lg text-center'>
                    <FaGitAlt className='text-6xl mx-auto text-[#ed5633]'/>
                    <h1>Git & GitHub</h1>
                </div>
                <div className='border-2 border-b-black w-35 py-4 inline-block rounded-lg text-center'>
                    <FaNodeJs className='text-6xl mx-auto text-[#9bcc4a]'/>
                    <h1>Node.js</h1>
                </div>
            </div>
        </div>
        </Container>
      
    </div>
  )
}

export default MySkills
