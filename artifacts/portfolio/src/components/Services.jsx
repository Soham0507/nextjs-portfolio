import React from 'react';
import { motion } from 'framer-motion';
import { assets, serviceData } from '../assets/assets';
import { ArrowRight } from 'lucide-react';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  visible: { opacity: 1, clipPath: "inset(0 0 0 0)", transition: { duration: 0.8, ease: "easeOut" } }
};

const sectionHeadingVariants = {
  hidden: { y: "100%" },
  visible: { y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

const cardVariants = {
  hidden: (custom) => ({ 
    opacity: 0, 
    y: 50,
    x: custom % 2 === 0 ? -20 : 20 
  }),
  visible: { 
    opacity: 1, 
    y: 0,
    x: 0,
    transition: { type: "spring", stiffness: 100, damping: 14 }
  }
};

const Services = () => {
  return (
    <section id="services" className="w-full scroll-mt-24">
      <motion.div 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-col gap-4 mb-12"
      >
        <motion.span variants={sectionLabelVariants} className="font-mono text-secondary inline-block">03. // CORE_COMPETENCIES</motion.span>
        <div className="overflow-hidden pb-2">
          <motion.h2 variants={sectionHeadingVariants} className="text-3xl md:text-5xl font-bold text-foreground">
            Services
          </motion.h2>
        </div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {serviceData.map(({ icon, title, description, link }, index) => (
          <motion.div 
            variants={cardVariants}
            custom={index}
            key={index} 
            className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 relative overflow-hidden flex flex-col h-full cursor-pointer hover:-translate-y-1"
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center border border-border mb-6 group-hover:scale-110 transition-transform duration-300">
                <img src={icon} alt="" className="w-6 h-6 filter brightness-0 invert opacity-80 group-hover:opacity-100" />
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-4">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">
                {description}
              </p>
              
              <a href={link || "#contact"} className="inline-flex items-center gap-2 text-primary font-mono text-sm group/link mt-auto">
                Execute()
                <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Services;