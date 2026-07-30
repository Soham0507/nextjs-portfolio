import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { certifi } from '../assets/assets';
import { Award, ExternalLink } from 'lucide-react';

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
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 14 } }
};

// Extracted 3D Card component for isolated hover state
function TiltCard({ title, path, Icon }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={path}
      target="_blank"
      rel="noopener noreferrer"
      variants={itemVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="group flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-muted transition-colors relative overflow-hidden cursor-pointer"
    >
      <div className="absolute top-3 right-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
        <ExternalLink size={16} />
      </div>
      
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
        {Icon ? <Icon size={24} /> : <Award size={24} />}
      </div>
      
      <h3 className="font-mono text-sm text-foreground mb-1">{title}</h3>
      <span className="text-xs text-muted-foreground">Verified Record</span>
    </motion.a>
  );
}

const Certificates = () => {
  return (
    <section id="certificate" className="w-full scroll-mt-24">
      <motion.div 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-col gap-4 mb-12"
      >
        <motion.span variants={sectionLabelVariants} className="font-mono text-secondary inline-block">05. // CREDENTIALS</motion.span>
        <div className="overflow-hidden pb-2">
          <motion.h2 variants={sectionHeadingVariants} className="text-3xl md:text-5xl font-bold text-foreground">
            Certifications
          </motion.h2>
        </div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {certifi.map((cert, index) => (
          <TiltCard key={index} {...cert} />
        ))}
      </motion.div>
    </section>
  );
};

export default Certificates;