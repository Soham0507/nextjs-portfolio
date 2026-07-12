import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { assets, workData } from '@/assets/assets';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function PortfolioSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.realIndex);
  };

  const totalSlides = workData.length;

  const calculateOpacity = (index) => {
  // Only the active (centered) slide gets full opacity (1)
  // All others get low opacity (0.3)
  return index === activeIndex ? 1 : 1;
};

  return (
    <div id="work" className="w-full text-black bg-gradient-to-tr from-blue-50 via-purple-50 to-pink-50 px-[12%] py-10 scroll-mt-20 relative">
      <h4 className="text-center mb-2 text-lg font-Ovo">My Portfolio</h4>
      <h2 className="text-center text-5xl font-Ovo">My Recent Work</h2>
      <p className="max-w-4xl mx-auto text-center font-Ovo mt-5 mb-12">
        Welcome to my portfolio! Here, you can explore some of the projects I have worked on...
      </p>

      <div className="relative">
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          slidesPerView={'auto'}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false,
          }}
          pagination={{ 
            el: '.portfolio-pagination', 
            clickable: true 
          }}
          navigation={{
            nextEl: '.portfolio-button-next',
            prevEl: '.portfolio-button-prev',
          }}
          modules={[EffectCoverflow, Pagination, Navigation]}
          className="portfolio-swiper"
          onSlideChange={handleSlideChange}
        >
          {workData.map((project, index) => (
            <SwiperSlide key={index} className="max-w-sm" style={{ opacity: calculateOpacity(index) }}>
                <div className="aspect-square bg-no-repeat bg-cover bg-amber-50 border-1 gap-30 border-gray-500 bg-center rounded-xl relative group cursor-pointer overflow-hidden shadow-lg"
                style={{ backgroundImage: `url(${typeof project.bgImage === 'string' ? project.bgImage : project.bgImage.src})` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="bg-white/90 backdrop-blur-sm w-10/12 rounded-lg absolute bottom-5 left-1/2 -translate-x-1/2 py-3 px-4 flex items-center justify-between duration-500 group-hover:bottom-7">
                  <div className="overflow-hidden">
                    <h2 className="font-semibold text-lg truncate">{project.title}</h2>
                    <p className="text-sm text-gray-700 truncate">{project.description}</p>
                  </div>
                  <div className="border rounded-full border-black w-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000]">
                    <Image src={assets.send_icon} alt="View" className="w-5" />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Centered Navigation Controls */}
        <div className="flex justify-center items-center gap-6 mt-8  absolute left-1/2 transform -translate-x-1/2 z-10 ">
          <div className="portfolio-button-prev cursor-pointer bg-white/80 rounded-full p-2 shadow-lg hover:bg-white transition-colors">
            <FaArrowLeft className="text-black text-xl" />
          </div>
          <div className="portfolio-pagination flex gap-2"></div>
          <div className="portfolio-button-next cursor-pointer bg-white/80 rounded-full p-2 shadow-lg hover:bg-white transition-colors">
            <FaArrowRight className="text-black text-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}