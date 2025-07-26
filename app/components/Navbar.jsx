import { assets } from '@/assets/assets'
import Image from 'next/image'
import React,{ useRef,useEffect,useState } from 'react'

const Navbar = () => {
    
    const[isScroll, setIsScroll] = useState(false);
    const[activeSection, setActiveSection] = useState('top');
    const sideMenuRef = useRef();
    const openMenu = () => {
        sideMenuRef.current.style.transform ='translateX(-16rem)'
    }

    const closeMenu = () => {
        sideMenuRef.current.style.transform ='translateX(16rem)'
    }

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScroll(true);
            } else {
                setIsScroll(false);
            }

            // Sections to track
            const sections = ['top', 'about', 'internship', 'services', 'work', 'certificate','blog', 'contact'];
            let currentSection = 'top';

            for (let section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 80) {
                        currentSection = section;
                    }
                }
            }
            setActiveSection(currentSection);
        };

        window.addEventListener('scroll', handleScroll);
        // Call handler once to set initial state
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

  return (
    <>
    <div className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%]'>
        <Image src={assets.header_bg_color} alt='' className='w-full' />
    </div>
    <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 ${isScroll ? "bg-white bg-opacity-50 backdrop-blur-lg shadow-sm": ""} `}>
       <a href="#top" >
          <Image src={assets.sm_3} alt='logo' className='w-20 cursor-pointer mr-14 ' />
</a>
       
        <ul className={` hidden text-white text-lg md:flex items-center gap-6 lg:gap-6 rounded-full px-12 py-3 cursor-pointer bg-gradient-to-r from-cyan-400  to-fuchsia-400 shadow-lg transition duration-300 ease-in-out 
            ${isScroll ? "" : "bg-white shadow-sm bg-opacity-50 text-black"} `}>
            <li>
              <a className={`relative font-Ovo hover:text-fuchsia-500 ${activeSection === 'top' ? 'text-fuchsia-500' : ''}`} href="#top">
                Home
                <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${activeSection === 'top' ? 'w-full bg-fuchsia-500' : 'w-0 bg-transparent'} group-hover:w-full group-hover:bg-fuchsia-500`}></span>
              </a>
            </li>
            <li>
              <a className={`relative font-Ovo hover:text-violet-500 ${activeSection === 'about' ? 'text-violet-500' : ''}`} href="#about">
                About me
                <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${activeSection === 'about' ? 'w-full bg-violet-500' : 'w-0 bg-transparent'} group-hover:w-full group-hover:bg-violet-500`}></span>
              </a>
            </li>
            <li>
              <a className={`relative font-Ovo hover:text-pink-500 ${activeSection === 'internship' ? 'text-pink-500' : ''}`} href="#internship">
                Internship
                <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${activeSection === 'internship' ? 'w-full bg-pink-500' : 'w-0 bg-transparent'} group-hover:w-full group-hover:bg-pink-500`}></span>
              </a>
            </li>
            <li>
              <a className={`relative font-Ovo hover:text-orange-700 ${activeSection === 'services' ? 'text-orange-700' : ''}`} href="#services">
                Services
                <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${activeSection === 'services' ? 'w-full bg-orange-700' : 'w-0 bg-transparent'} group-hover:w-full group-hover:bg-orange-700`}></span>
              </a>
            </li>
            <li>
              <a className={`relative font-Ovo hover:text-teal-300 ${activeSection === 'work' ? 'text-teal-300' : ''}`} href="#work">
                My Work
                <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${activeSection === 'work' ? 'w-full bg-teal-300' : 'w-0 bg-transparent'} group-hover:w-full group-hover:bg-teal-300`}></span>
              </a>
            </li>   
            <li>
              <a className={`relative font-Ovo hover:text-rose-500 ${activeSection === 'certificate' ? 'text-rose-500' : ''}`} href="#certificate">
                Certificates
                <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${activeSection === 'certificate' ? 'w-full bg-rose-500' : 'w-0 bg-transparent'} group-hover:w-full group-hover:bg-rose-500`}></span>
              </a>
            </li>
            <li>
              <a className={`relative font-Ovo hover:text-amber-200 ${activeSection === 'blog' ? 'text-amber-200' : ''}`} href="#blog">
                Blog 
                <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${activeSection === 'blog' ? 'w-full bg-amber-200' : 'w-0 bg-transparent'} group-hover:w-full group-hover:bg-amber-200`}></span>
              </a>
            </li>
            <li>
              <a className={`relative font-Ovo hover:text-cyan-300 ${activeSection === 'contact' ? 'text-cyan-300' : ''}`} href="#contact">
                Contact me
                <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${activeSection === 'contact' ? 'w-full bg-cyan-300' : 'w-0 bg-transparent'} group-hover:w-full group-hover:bg-cyan-300`}></span>
              </a>
            </li>
        </ul>
        <div className='flex items-center gap-4'>

            {/* <button  >
                <Image src={assets.moon_icon}  alt='moon icon' className='w-6' />
            </button> */}

            <a href="#contact" className='hidden text-black lg:flex items-center gap-3 px-10 py-2.5 border border-grey-500 rounded-full ml-4 font-Ovo ' >
                Let's Talk 
                <Image src ={assets.arrow_icon } alt='img' className=' w-3' /> </a>
            
            <button className='block md:hidden ml-3' onClick={openMenu}>
                <Image src={assets.menu_black} alt='menu icon' className='w-6' />
            </button>
       
        </div>

        {/* Mobile Menu */}
        <ul ref={sideMenuRef} className='flex md:hidden text-black flex-col gap-4 py-20 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500'>
           
           <div className='absolute top-6 right-6' onClick={closeMenu}>
            <Image src={assets.close_black} alt='logo' className='w-5 cursor-pointer' />
           </div>

            <li><a className='font-Ovo' onClick={closeMenu} href="#top">Home</a></li>
            <li><a className='font-Ovo' onClick={closeMenu} href="#about">About me</a></li>
            <li><a className='font-Ovo' onClick={closeMenu} href="#internship">Internship</a></li>
            <li><a className='font-Ovo' onClick={closeMenu} href="#services">Services</a></li>
            <li><a className='font-Ovo' onClick={closeMenu} href="#work">My Work</a></li>   
            <li><a className='font-Ovo' onClick={closeMenu} href="#certificate">Certificates</a></li>
            <li><a className='font-Ovo' onClick={closeMenu} href="#contact">Contact me</a></li>
        </ul>

    </nav>
    </>
  )
}

export default Navbar
