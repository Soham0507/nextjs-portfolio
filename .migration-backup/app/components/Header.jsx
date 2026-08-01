import Image from 'next/image'
import { assets } from '@/assets/assets'
import React, { useEffect, useState, useRef } from 'react';
const Header = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const phrases = [
    'Frontend Developer',
    'ML Engineer',
    'Data Analyst',
  ];

  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = phrases[loopNum % phrases.length];
      
      if (isDeleting) {
        setText(currentPhrase.substring(0, text.length - 1));
        setTypingSpeed(50); // Very fast backspacing
      } else {
        setText(currentPhrase.substring(0, text.length + 1));
        setTypingSpeed(150 + Math.random() * 100); // Variable typing speed
      }

      if (!isDeleting && text === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 1000); // Shorter pause
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  return (
    <div className='w-full max-w-6xl mx-auto px-6 py-12 md:py-24 flex flex-col md:flex-row items-center gap-8 md:gap-12'>
      

      {/* Content - Right Side */}
      <div className='flex-1 text-left space-y-6'>
        <h3 className='flex items-center gap-3 text-2xl md:text-3xl font-medium'>
          <span className='text-gray-700'>Hey there!</span>
          <Image 
            src={assets.hand_icon}  
            alt='wave' 
            className='w-8 h-8 animate-waving-hand'
          />
        </h3>

        <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight'>
          I'm <span className='text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-400 animate-gradient-shift'>Soham Mhatre</span>
        </h1>

        <div className='h-16 md:h-20 flex items-center'>
          <h2 className='text-2xl md:text-3xl lg:text-4xl font-medium'>
            <span className='text-gray-600'>A </span>
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-yellow-400 animate-gradient-shift'>
              {text}
            </span>
            <span className="ml-1.5 h-8 w-1 bg-gradient-to-b from-blue-500 to-purple-500 animate-pulse"></span>
          </h2>
        </div>

        <p className='text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl'>
          Crafting exceptional digital experiences through innovative web solutions 
          and cutting-edge AI applications. I bridge the gap between design and 
          technology to build performant, accessible products.
        </p>

        <div className='flex flex-wrap gap-4 pt-4'>
          <a href="#contact" className='px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center gap-2 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] font-medium'>
            Get In Touch
            <Image src={assets.right_arrow_white} alt='' className='w-4 transition-transform group-hover:translate-x-1' />
          </a>
          <a href="/soham-satej-mhatre-resume.pdf" download className='px-8 py-3 rounded-xl text-black border-2 border-gray-300 flex items-center gap-2 hover:bg-gray-50 transition-all duration-300 hover:scale-[1.02] font-medium'>
            Download Resume
            <Image src={assets.download_icon} alt='' className='w-4' />
          </a>
        </div>
      </div>

  <div className="relative flex justify-center items-center left-15 p-2 w-full max-w-xs md:max-w-sm mx-auto">
  {/* Rotating Gradient Rings */}
  <div className="ring absolute inset-0 flex justify-center items-center">
    <i style={{"--clr": "#00ff0a"}}></i>
    <i style={{"--clr": "#ff0057"}}></i>
    <i style={{"--clr": "#fffd44"}}></i>
  </div>

  {/* Profile Image Container */}
  <div className='relative group w-full h-full '>
    {/* Animated Gradient Border */}
     <div 
      className='absolute hover:blur-3xl inset-0 rounded-3xl overflow-hidden'
      style={{
        background: '#d946ef',
        animation: 'gradientFlow 1s ease infinite',
        backgroundSize: '300% 300%',
        filter: 'blur(150px)',
        opacity: 0.9,
        transition: 'filter 0.5s ease'
      }}
    ></div> 
    

    {/* Profile Image */}
    <Image 
      src={assets.self_1}  
      alt="Profile"
      width={200}
      height={200}
      className='relative z-10 rounded-se-4xl rounded-l-4xl w-full h-auto object-cover border-4 border-white/90 shadow-xl transform group-hover:scale-105 transition-transform duration-500'/>
  </div>

  </div>
    </div>
  );
};



export default Header;