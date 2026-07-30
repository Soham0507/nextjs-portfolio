import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';
import { Briefcase, Calendar } from 'lucide-react';

const Internship = () => {
  return (
    <section id="internship" className="w-full scroll-mt-24">
      <div className="flex flex-col gap-4 mb-12">
        <span className="font-mono text-secondary">02. // EXPERIENCE</span>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground">Work History</h2>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full rounded-2xl bg-card border border-border overflow-hidden flex flex-col lg:flex-row group"
      >
        <div className="p-8 lg:p-12 lg:w-3/5 flex flex-col justify-center space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-sm font-mono">
            <span className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3 py-1 rounded-md border border-primary/20">
              <Briefcase size={14} />
              Web Developer Intern
            </span>
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <Calendar size={14} />
              1 Month Duration
            </span>
          </div>

          <h3 className="text-2xl font-bold text-foreground">JSW (Jindal Steel & Power)</h3>
          
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              During my internship at JSW, I developed a full-stack platform showcasing DIY ideas. The system was engineered to be highly accessible, engaging audiences across all age groups through intuitive UX patterns.
            </p>
            <p>
              Architected responsive layouts, implemented dynamic content rendering, and optimized database queries for seamless navigation and robust performance.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap gap-2">
            {['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap'].map(tech => (
              <span key={tech} className="text-xs font-mono px-2 py-1 rounded border border-border text-foreground bg-muted">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:w-2/5 relative min-h-[300px] border-t lg:border-t-0 lg:border-l border-border bg-muted/30 p-6 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.1)_0%,transparent_70%)]"></div>
          <img 
            src={assets.internship} 
            alt="Internship Project" 
            className="relative z-10 w-full max-w-[300px] object-cover rounded-xl shadow-2xl border border-border group-hover:scale-105 transition-transform duration-700 filter grayscale-[0.3] group-hover:grayscale-0" 
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Internship;
