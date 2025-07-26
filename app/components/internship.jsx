import { assets } from '@/assets/assets';
import Image from 'next/image';
import React from 'react';

const Internship = () => {
  return (
    <section id="internship" className="w-full text-black px-[12%] py-10 scroll-mt-20 bg-gradient-to-tr from-blue-50 via-purple-50 to-pink-50">
      <h2 className="text-center text-5xl font-Ovo mb-12">Internship Experience</h2>

      <div className="flex flex-col lg:flex-row gap-20  max-w-7xl mx-auto">
        {/* Text Content - Left Side */}
        <div className="lg:w-1/2">
          <div className="font-Ovo text-xl text-center justify-center animate-gradient-shift bg-gradient-to-r from-cyan-400 to-pink-600 text-transparent bg-clip-text space-y-4 space-x-10 ">
            <p className="mt-6">
              During my one month internship at JSW as a Web Developer, I had the opportunity to work on a project to create a website showcasing DIY ideas. This website was designed to be accessible and engaging for a wide audience, from small children to adults.
            </p>
            <p>
              The project involved designing user-friendly interfaces, implementing responsive layouts, and ensuring smooth navigation to provide an enjoyable experience for users of all ages.
            </p>
            <p>
              Technologies used: HTML5, CSS3, JavaScript, php, MySQLI, and Bootstrap.
            </p>
          </div>
        </div>

        {/* Image Content - Right Side */}
        <div className="lg:w-10/20">
          <h3 className="text-2xl font-Ovo mb-4 text-center lg:text-center">Project Image</h3>
          <Image src={assets.internship} alt="Internship" className="w-fit h-[400px] object-cover rounded-2xl" />
        </div>
      </div>
    </section>
  );
};

export default Internship;
