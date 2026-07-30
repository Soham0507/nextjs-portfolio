import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  const navItems = [
    { id: 'top', label: '~/home' },
    { id: 'about', label: '~/about' },
    { id: 'internship', label: '~/experience' },
    { id: 'services', label: '~/services' },
    { id: 'work', label: '~/work' },
    { id: 'certificate', label: '~/certs' },
    { id: 'blog', label: '~/blog' },
    { id: 'contact', label: '~/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      let current = 'top';
      for (let item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const navItemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: 'spring', stiffness: 120, damping: 14 } 
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border/50 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-12 lg:px-24 flex items-center justify-between">
        <motion.a 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          href="#top" 
          className="flex items-center gap-2 text-primary font-mono font-bold text-xl hover:text-primary/80 transition-colors"
        >
          <Terminal size={24} />
          <span>soham.sh</span>
        </motion.a>

        {/* Desktop Nav */}
        <motion.nav 
          variants={navContainerVariants}
          initial="hidden"
          animate="visible"
          className="hidden lg:flex items-center gap-1 relative"
        >
          {navItems.map((item) => (
            <motion.a
              variants={navItemVariants}
              key={item.id}
              href={`#${item.id}`}
              className={`relative font-mono text-sm px-4 py-2 rounded-md transition-colors z-10 ${
                activeSection === item.id 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute inset-0 bg-primary/10 border border-primary/20 rounded-md -z-10"
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                />
              )}
              {item.label}
            </motion.a>
          ))}
        </motion.nav>

        {/* Mobile Menu Toggle */}
        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="lg:hidden text-foreground p-2" 
          onClick={() => setIsOpen(true)}
        >
          <Menu size={24} />
        </motion.button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 right-0 w-[280px] bg-card border-l border-border shadow-2xl flex flex-col z-50 p-6"
            >
              <div className="flex justify-end mb-8">
                <button onClick={() => setIsOpen(false)} className="p-2 text-muted-foreground hover:text-foreground">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col gap-2 relative">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setIsOpen(false)}
                    className={`relative font-mono text-sm p-4 rounded-lg transition-all z-10 ${
                      activeSection === item.id 
                        ? 'text-primary' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {activeSection === item.id && (
                      <motion.div
                        layoutId="mobile-navbar-indicator"
                        className="absolute inset-0 bg-primary/10 border border-primary/20 rounded-lg -z-10"
                        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                      />
                    )}
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;