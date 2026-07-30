import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';
import { Download, ChevronRight, Code2 } from 'lucide-react';

const Header = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const phrases = [
    'Frontend Developer',
    'ML Engineer',
    'Data Analyst',
  ];

  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = phrases[loopNum % phrases.length];
      
      if (isDeleting) {
        setText(currentPhrase.substring(0, text.length - 1));
        setTypingSpeed(50);
      } else {
        setText(currentPhrase.substring(0, text.length + 1));
        setTypingSpeed(150 - Math.random() * 50);
      }

      if (!isDeleting && text === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  return (
    <section id="top" className="w-full min-h-[80vh] flex flex-col lg:flex-row items-center justify-between gap-12 pt-20">
      
      {/* Content */}
      <div className="flex-1 space-y-8 z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm"
        >
          <Code2 size={16} />
          <span>Status: Available for hire</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
            I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Soham Mhatre</span>
          </h1>
          
          <div className="h-12 md:h-16 flex items-center font-mono text-2xl md:text-3xl text-muted-foreground">
            <span className="text-secondary mr-2">const</span> 
            <span className="text-foreground mr-2">role</span> 
            <span className="text-primary mr-2">=</span> 
            <span className="text-accent">"{text}</span>
            <span className="w-[3px] h-[1em] bg-foreground animate-pulse ml-1"></span>
            <span className="text-accent">"</span>
            <span className="text-foreground">;</span>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-2xl leading-relaxed"
        >
          Crafting exceptional digital experiences through innovative web solutions 
          and cutting-edge AI applications. I bridge the gap between design and 
          technology to build performant, accessible products.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-4 pt-4"
        >
          <a href="#contact" className="group flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-medium transition-all">
            Initialize Contact
            <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href="/soham-satej-mhatre-resume.pdf" download className="group flex items-center gap-2 bg-card hover:bg-muted border border-border px-6 py-3 rounded-md font-medium transition-all text-foreground">
            <Download size={18} />
            fetch(Resume)
          </a>
        </motion.div>
      </div>

      {/* Image / Graphic */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="w-full max-w-md lg:w-1/2 relative"
      >
        <div className="aspect-square rounded-2xl bg-card border border-border p-4 relative overflow-hidden group">
          {/* Terminal header */}
          <div className="flex items-center gap-2 mb-4 border-b border-border/50 pb-4">
            <div className="w-3 h-3 rounded-full bg-destructive/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-secondary/80"></div>
            <span className="ml-2 font-mono text-xs text-muted-foreground">profile.exe</span>
          </div>
          
          <img 
            src={assets.self_1}  
            alt="Soham Mhatre"
            className="w-full h-[calc(100%-3rem)] object-cover rounded-xl filter grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60"></div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -z-10 top-1/2 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
        <div className="absolute -z-10 bottom-0 left-1/4 w-48 h-48 bg-secondary/20 rounded-full blur-[60px]"></div>
      </motion.div>

    </section>
  );
};

export default Header;
