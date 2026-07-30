import React from 'react'
import { certifi } from '../assets/assets'

const Certificates = () => {
  return (
    <div id="certificate" className='w-full text-black px-[12%] py-30 scroll-mt-20 bg-gradient-to-tr from-blue-50 via-purple-50 to-pink-50'>
      <h4 className='text-center mb-2 text-lg font-Ovo'>
        My Certificates
      </h4>
      <h2 className='text-center text-5xl font-Ovo'>
        Course Completion Certificates
      </h2>
      <p className='max-w-4xl mx-auto text-center font-Ovo mt-5 mb-12'>
        I offer a range of services to help you build your online presence and achieve your business goals. 
        From web development to machine learning model deployment, I have the skills and expertise to deliver high-quality solutions tailored to your needs.
      </p>

      <div className='grid my-10 gap-6' style={{gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'}}>
        {certifi.map(({ title, path, icon: Icon }, index) => (
          <div key={index} className='bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-800 cursor-pointer hover:-translate-y-2 hover:bg-lightHover flex flex-col items-center'>
            
            {Icon && <Icon className='text-4xl text-blue-600 mb-2' />}
            <h3 className='text-lg my-4 text-gray-700 text-center'>{title}</h3>
            <a href={path} target="_blank" rel="noopener noreferrer" className='text-blue-600 hover:underline'>
              View Certificate
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Certificates
