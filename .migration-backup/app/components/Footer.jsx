import Image from 'next/image'
import React from 'react'
import { assets } from '@/assets/assets'
const Footer = () => {
  return (
    <div>
        <div className='text-center'> 
            <Image src={assets.sm_3} alt="Footer Image" className='w-20 mx-auto mb-2' />
         <div className='w-max flex text-black items-center gap-2 mx-auto'>
            <Image src={assets.mail_icon} alt="Copyright Image" className='w-6' />
            sohammhatre0507@gmail.com
         </div>
        </div>
        <div className='text-center text-black sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-10 py-6'>
            <p>
                © 2024 Soham Hatre. All rights reserved. Built with <span className='text-red-500'>&#9829;</span> using Next.js and Tailwind CSS.
            </p>

            <ul className='flex items-center justify-center gap-10 mt-4 sm:mt-0'>
                <li>
                    <a href=" https://github.com/sohamhatre" target="_blank" rel="noopener noreferrer" className='text-blue-500 hover:underline'>
                        GitHub
                    </a>
                </li>
                <li>
                    <a href="https://www.linkedin.com/in/soham-satej-mhatre-02853026b/" target="_blank" rel="noopener noreferrer" className='text-blue-500 hover:underline'>
                        LinkedIn
                    </a>
                </li>
                <li>    
                    <a href="https://medium.com/@sohammh22comp" target="_blank" rel="noopener noreferrer" className='text-blue-500 hover:underline'>
                        Medium 
                    </a>
                </li>
                
            </ul>
        </div>
    </div>
  )
}

export default Footer