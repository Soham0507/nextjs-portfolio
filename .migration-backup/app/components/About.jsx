import { assets, infoList, toolsData } from '@/assets/assets'
import React from 'react'
import Image from 'next/image'

const About = () => {
  return (
  <div id='about' className='w-full px-[12%] py-10 scroll-mt-20 bg-gradient-to-tr from-blue-50 via-purple-50 to-pink-50' >
        <h4 className='text-center mb-2 text-lg font-Ovo text-black'>Introduction</h4>
        <h2 className ='text-center text-5xl font-Ovo text-black'>About me </h2>
        <div className='flex w-full flex-col lg:flex-row text-center items-center gap-20 my-20' >
            
            <div className='flex-1 items-center justify-center' >
                <p className='mb-10 max-w-6xl text-center font-Ovo text-black'>
                    I have experience in various programming languages and frameworks, and I am always eager to learn more. 
                    My goal is to create efficient and user-friendly applications that make a positive impact on people's lives.
                </p>
                
        <div className='flex  justify-center gap-4' >
                 <ul className=' grid grid-cols-1 sm:grid-cols-3 gap-4 font-Ovo ' >
                   {infoList.map(({icon, icondark,title, description},index) => (

                    <li className='glassy-animated-border border-[0.5px] 
    rounded-xl p-1 cursor-pointer hover:-translate-y-1 duration-500 hover:shadow-black '
                    key ={index} 
                    style={{
        background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #dee2e6, #ced4da)',
        animation: 'gradientFlow 1s ease infinite',
        opacity: 0.8,
        transition: 'filter 0.5s ease'
      }}>
                      <Image src={icon} alt={title} className='w-5 inline-block mt-2' />
                      <h3 className='my-1 font-semibold text-gray-700' >{title}</h3>
                      <p className='text-gray-600 py-5 text-sm'>{description}</p>
                    </li>

                   ))}
                 </ul>
                </div>
                <h4 className='text-black mt-5'>
                     Tools I use 
                </h4>

                <ul className='flex items-center justify-center gap-3'>

                  {toolsData.map((tool, index) => (
                    <li key={index} className='flex items-center justify-center w-12 sm:w-14 aspect-square border rounded-lg cursor-pointer hover:-translate-y-1 duration-500'>
                      <Image src={tool} alt='tool' className='w-5 sm:w-7' />  
                  

                  </li>
                   ))}
                </ul>
            </div>
        </div>
    </div>
  )
}

export default About
