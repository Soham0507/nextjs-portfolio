import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Terminal } from 'lucide-react';
import { FaMedium } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full border-t border-border bg-background mt-24 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.05)_0%,transparent_50%)] pointer-events-none"></div>
      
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
          <a href="https://github.com/sohamhatre" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:bg-primary/10 transition-all hover:scale-110">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/soham-satej-mhatre-02853026b/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:bg-primary/10 transition-all hover:scale-110">
            <Linkedin size={20} />
          </a>
          <a href="https://medium.com/@sohammh22comp" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:bg-primary/10 transition-all hover:scale-110">
            <FaMedium size={20} />
          </a>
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