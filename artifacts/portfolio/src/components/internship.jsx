import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';
import { Briefcase, Calendar } from 'lucide-react';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  visible: { opacity: 1, clipPath: "inset(0 0 0 0)", transition: { duration: 0.8, ease: "easeOut" } }
};

const sectionHeadingVariants = {
  hidden: { y: "100%" },
  visible: { y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

const textContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

const textLineVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 15 } }
};

const Internship = () => {
  return (
    <section id="internship" className="w-full scroll-mt-24">
      <motion.div 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-col gap-4 mb-12"
      >
        <motion.span variants={sectionLabelVariants} className="font-mono text-secondary inline-block">02. // EXPERIENCE</motion.span>
        <div className="overflow-hidden pb-2">
          <motion.h2 variants={sectionHeadingVariants} className="text-3xl md:text-5xl font-bold text-foreground">
            Work History
          </motion.h2>
        </div>
      </motion.div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="w-full rounded-2xl bg-card border border-border overflow-hidden flex flex-col lg:flex-row group"
      >
        <motion.div variants={textContainerVariants} className="p-8 lg:p-12 lg:w-3/5 flex flex-col justify-center space-y-6">
          <motion.div variants={textLineVariants} className="flex flex-wrap items-center gap-4 text-sm font-mono">
            <span className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3 py-1 rounded-md border border-primary/20">
              <Briefcase size={14} />
              Web Developer Intern
            </span>
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <Calendar size={14} />
              1 Month Duration
            </span>
          </motion.div>

          <motion.h3 variants={textLineVariants} className="text-2xl font-bold text-foreground">JSW (Jindal Steel & Power)</motion.h3>
          
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <motion.p variants={textLineVariants}>
              During my internship at JSW, I developed a full-stack platform showcasing DIY ideas. The system was engineered to be highly accessible, engaging audiences across all age groups through intuitive UX patterns.
            </motion.p>
            <motion.p variants={textLineVariants}>
              Architected responsive layouts, implemented dynamic content rendering, and optimized database queries for seamless navigation and robust performance.
            </motion.p>
          </div>

          <motion.div variants={textContainerVariants} className="pt-4 flex flex-wrap gap-2">
            {['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap'].map(tech => (
              <motion.span variants={textLineVariants} key={tech} className="text-xs font-mono px-2 py-1 rounded border border-border text-foreground bg-muted">
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50, rotate: -3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.3 }}
          className="lg:w-2/5 relative min-h-[300px] border-t lg:border-t-0 lg:border-l border-border bg-muted/30 p-6 flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.1)_0%,transparent_70%)] pointer-events-none"></div>
          <img 
            src={assets.internship} 
            alt="Internship Project" 
            className="relative z-10 w-full max-w-[300px] object-cover rounded-xl shadow-2xl border border-border group-hover:scale-105 transition-transform duration-700 filter grayscale-[0.3] group-hover:grayscale-0" 
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Internship;