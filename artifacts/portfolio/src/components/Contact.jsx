import React from 'react'
import { useForm, ValidationError } from '@formspree/react'; 
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Contact = () => {
   const [state, handleSubmit] = useForm("mnnvovrr");
  if (state.succeeded) {
      return <p>Thanks for joining!</p>;
  }
  return (
    <div id="contact" className=' text-black w-full px-[12%] py-2 scroll-mt-10 bg-gradient-to-tr from-blue-50 via-purple-50 to-pink-50'>
        
        <h4 className='text-center mb-2 text-lg font-Ovo'>
         Contact me 
        </h4>

        <h2 className ='text-center text-5xl font-Ovo'>
            Get in touch 
        </h2>

        <p className ='max-w-4xl mx-auto text-center font-Ovo mt-5 mb-1'>
            If you have any questions or would like to discuss a project, feel free to reach out to me.
            I am always open to new opportunities and collaborations. I look forward to hearing from you!
        </p>
    <div className="flex-1 w-full flex flex-col items-center p-8 sm:p-4 box-border">
  <div className="w-full lg:w-7/12 bg-white rounded-2xl p-10 shadow-xl shadow-blue-100 mb-8">
    <form className="flex flex-col gap-4  text-xl" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className='text-blue-600'>Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your name"
          required
          className="w-full  p-1.5 border-2 border-gray-200 rounded-lg text-lg transition-all duration-300 box-border"
        />
      </div>
      
      <div>
        <label htmlFor="email" className='text-blue-600'>Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="your@email.com"
          required
          className="w-full p-1.5 border-2 border-gray-200 rounded-lg text-lg transition-all duration-300 box-border"
        />
        <ValidationError
          prefix="Email"
          field="email"
          errors={state.errors}
        />
      </div>
      
      <div>
        <label htmlFor="message" className='text-blue-600'>Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="How can we help you?"
          rows="4"
          required
          className="w-full p-1.5 border-2 border-gray-200 rounded-lg text-lg transition-all duration-300 box-border"
        ></textarea>
      </div>
      
      <button
        type="submit"
        disabled={state.submitting}
        className="w-full p-1.5 bg-gradient-to-r from-blue-600 to-blue-400 text-white border-none rounded-lg font-semibold cursor-pointer transition-all duration-300 text-xl"
      >
        Send Message
      </button>
    </form>
  </div>
  
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-4xl my-4 text-center">
    <div className="bg-white rounded-xl pt-3 shadow-lg ">
      <FiMail size={20} color="#0066ff" className="mx-auto" />
      <h3 className="text-[1.3rem]">Email</h3>
      <p className="">sohammhatre0507@gmail.com</p>
    </div>
    
    <div className="bg-white rounded-xl pt-3 shadow-lg">
      <FiPhone size={20} color="#0066ff" className="mx-auto" />
      <h3 className="text-[1.3rem]">Phone</h3>
      <p className="">+918180022147</p>
    </div>
    
    <div className="bg-white rounded-xl pt-4 shadow-lg">
      <FiMapPin size={20} color="#0066ff" className="mx-auto" />
      <h3 className="text-[1.3rem]">Office</h3>
      <p className="">Alibag, Maharashtra, India</p>
    </div>
  </div>
  
  <div className="w-full max-w-2xl rounded-xl overflow-hidden shadow-xl mt-9 mb-8">
    <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d27367.384541631975!2d72.87466137005315!3d18.653086511863087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e1!3m2!1sen!2sin!4v1750505571947!5m2!1sen!2sin" 
    width="700" 
    height="450" 
    style={{border: 0}}
     allowFullScreen="" 
     loading="lazy" 
     referrerPolicy="no-referrer-when-downgrade">

     </iframe>
  </div>
</div>
    </div>
  )
}

export default Contact