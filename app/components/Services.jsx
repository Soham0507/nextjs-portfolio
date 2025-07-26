import { assets, serviceData } from '@/assets/assets'
import React from 'react'
import Image from 'next/image'


const Services = () => {
  return (
    <div id="services" className='w-full text-black px-[12%] py-10 scroll-mt-20 bg-gradient-to-tr from-blue-50 via-purple-50 to-pink-50'>
        <h4 className='text-center mb-2 text-lg font-Ovo'>
        What I do
        </h4>
        <h2 className ='text-center text-5xl font-Ovo'>
            My Services
        </h2>
        <p className ='max-w-4xl mx-auto text-center font-Ovo mt-5 mb-12'>
            I offer a range of services to help you build your online presence and achieve your business goals. 
            From web development to machine learning model deployment, I have the skills and expertise to deliver high-quality solutions tailored to your needs.
        </p>

        <div className='grid my-10 gap-8' style={{gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'}} >
             {serviceData.map(({icon,title,description,link},index) => (
               <div key={index} className=' p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-800 cursor-pointer hover:-translate-y-2'
                style={{
        background: 'linear-gradient(160deg, #f8f9fa, #e9ecef, #dee2e6, #ced4da)',
        animation: 'gradientFlow 1s ease infinite',
        opacity: 0.9,
        transition: 'filter 0.5s ease'}} >
                <Image src={icon} alt='' className='w-10' />
                <h3 className='text-2xl my-4 text-gray-700'>{title}</h3>
                <p className='text-gray-500 text-1xl leading-5'>
                    {description}
                </p>
                <a href={link} className='text-blue-500 hover:underline mt-2 flex items-center gap-2mt-5 font-Ovo text-sm'>
                    Know More  <Image src={assets.right_arrow} className='w-4' alt='' /> 
                </a>
               </div>
             ))}
        </div>

    </div>
  )
}

export default Services