import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { certifi } from '../assets/assets';
import { FaCode, FaBrain, FaPaintBrush, FaServer, FaUserTie } from 'react-icons/fa';
import { ChevronRight } from 'lucide-react';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  visible: { opacity: 1, clipPath: "inset(0 0 0 0)", transition: { duration: 0.8, ease: "easeOut" } }
};

const sectionHeadingVariants = {
  hidden: { y: "100%" },
  visible: { y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

const categoryDefinitions = [
  { id: 'web-development', name: 'web-development', icon: FaCode, color: 'text-blue-500', match: ['Angular7', 'AngularJS', 'ExpressJS', 'JavaScript', 'ReactJS'] },
  { id: 'data-ai', name: 'data-and-ai', icon: FaBrain, color: 'text-purple-500', match: ['Data Science', 'Machine Learning', 'GenAI', 'Power BI'] },
  { id: 'design', name: 'design', icon: FaPaintBrush, color: 'text-pink-500', match: ['UI/UX'] },
  { id: 'systems', name: 'systems', icon: FaServer, color: 'text-emerald-500', match: ['Computer Network', 'MySQL'] },
  { id: 'management', name: 'management', icon: FaUserTie, color: 'text-amber-500', match: ['Human Resource'] }
];

function TiltCard({ title, Icon, categoryName }) {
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
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.8, y: 30 },
        visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 14 } }
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="group flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border transition-colors relative overflow-hidden"
    >
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
        {Icon ? <Icon size={24} /> : null}
      </div>
      
      <h3 className="font-mono text-sm text-foreground mb-1">{title}</h3>
      <span className="text-xs text-muted-foreground">{categoryName}</span>
    </motion.div>
  );
}

const Certificates = () => {
  const [openCategory, setOpenCategory] = useState('web-development');

  // Pre-process certs into grouped categories based on definitions
  const groupedCerts = categoryDefinitions.map(def => {
    const matchingCerts = certifi.filter(cert => def.match.includes(cert.title));
    return {
      ...def,
      certs: matchingCerts
    };
  }).filter(group => group.certs.length > 0);

  const toggleCategory = (id) => {
    setOpenCategory(prev => prev === id ? null : id);
  };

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

      <div className="w-full max-w-4xl mx-auto space-y-3">
        {groupedCerts.map((category) => {
          const isOpen = openCategory === category.id;
          const CategoryIcon = category.icon;

          return (
            <motion.div 
              key={category.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="w-full"
            >
              <button
                onClick={() => toggleCategory(category.id)}
                className={`w-full flex items-center justify-between p-4 bg-card border transition-all duration-300 ${
                  isOpen 
                    ? 'border-border border-l-2 border-l-primary' 
                    : 'border-border hover:border-l-2 hover:border-l-primary'
                }`}
              >
                <div className="flex items-center gap-3 font-mono">
                  <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="text-secondary"
                  >
                    <ChevronRight size={18} />
                  </motion.div>
                  <span className="text-foreground text-sm sm:text-base">/{category.name}</span>
                  <span className="text-muted-foreground text-xs sm:text-sm">({category.certs.length} certs)</span>
                </div>
                <div className={`${category.color} opacity-80`}>
                  <CategoryIcon size={20} />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className="overflow-hidden bg-card/30 border-x border-b border-border"
                  >
                    <motion.div 
                      variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } }
                      }}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6"
                    >
                      {category.certs.map((cert, index) => (
                        <TiltCard 
                          key={index} 
                          title={cert.title} 
                          Icon={cert.icon} 
                          categoryName={category.name} 
                        />
                      ))}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Certificates;