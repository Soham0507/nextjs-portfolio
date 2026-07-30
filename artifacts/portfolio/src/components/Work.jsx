import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { workData } from '../assets/assets';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  visible: { opacity: 1, clipPath: "inset(0 0 0 0)", transition: { duration: 0.8, ease: "easeOut" } }
};

const sectionHeadingVariants = {
  hidden: { y: "100%" },
  visible: { y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

export default function Work() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="work" className="w-full scroll-mt-24 relative">
      <motion.div 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-col gap-4 mb-12"
      >
        <motion.span variants={sectionLabelVariants} className="font-mono text-secondary inline-block">04. // PORTFOLIO</motion.span>
        <div className="overflow-hidden pb-2">
          <motion.h2 variants={sectionHeadingVariants} className="text-3xl md:text-5xl font-bold text-foreground">
            Recent Builds
          </motion.h2>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 70, damping: 20, delay: 0.2 }}
        className="relative w-full"
      >
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false,
          }}
          navigation={{
            nextEl: '.work-next',
            prevEl: '.work-prev',
          }}
          modules={[EffectCoverflow, Navigation]}
          className="w-full pb-16"
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {workData.map((project, index) => (
            <SwiperSlide key={index} className="max-w-[320px] sm:max-w-[400px]">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-card border border-border group cursor-pointer shadow-xl">
                <img 
                  src={typeof project.bgImage === 'string' ? project.bgImage : project.bgImage.src}
                  alt={project.title}
                  className="w-full h-full object-cover filter grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-300"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="font-mono text-xs text-primary mb-2">{'<Project>'}</div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{project.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                </div>

                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-foreground hover:text-primary hover:border-primary">
                  <ExternalLink size={18} />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex justify-center gap-4 mt-8 relative z-10">
          <button className="work-prev w-12 h-12 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:bg-muted transition-all cursor-pointer">
            <ChevronLeft size={24} />
          </button>
          <button className="work-next w-12 h-12 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:bg-muted transition-all cursor-pointer">
            <ChevronRight size={24} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}