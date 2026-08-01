import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Terminal } from 'lucide-react';
import { FaMedium } from 'react-icons/fa';
import Magnetic from './Magnetic';

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-background mt-24 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsl(var(--primary)/0.08)_0%,transparent_50%)] pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px" }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="max-w-[1400px] mx-auto px-4 md:px-12 lg:px-24 flex flex-col items-center relative z-10"
      >
        <div className="flex items-center gap-2 text-foreground font-mono font-bold text-2xl mb-8">
          <Terminal size={28} className="text-primary" />
          <span>soham.sh</span>
        </div>

        <div className="flex items-center gap-6 mb-8">
          <Magnetic as="a" href="https://github.com/sohamhatre" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.15 }} className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:shadow-[0_0_20px_-5px_hsl(var(--primary)/0.6)] transition-colors">
            <Github size={20} />
          </Magnetic>
          <Magnetic as="a" href="https://www.linkedin.com/in/soham-satej-mhatre-02853026b/" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.15 }} className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:shadow-[0_0_20px_-5px_hsl(var(--primary)/0.6)] transition-colors">
            <Linkedin size={20} />
          </Magnetic>
          <Magnetic as="a" href="https://medium.com/@sohammh22comp" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.15 }} className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:shadow-[0_0_20px_-5px_hsl(var(--primary)/0.6)] transition-colors">
            <FaMedium size={20} />
          </Magnetic>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8"></div>

        <div className="text-center font-mono text-sm text-muted-foreground">
          <p className="mb-2">
            © {new Date().getFullYear()} Soham Mhatre. System initialized.
          </p>
          <p className="text-xs opacity-60 flex items-center justify-center gap-1">
            Built with <span className="text-destructive animate-pulse">♥</span> using React & Tailwind
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;