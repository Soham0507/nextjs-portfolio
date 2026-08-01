import { motion, useScroll, useSpring } from 'framer-motion';
import { useActiveSection } from '../hooks/useActiveSection';
import { navItems } from './Navbar';

const sectionIds = navItems.map((item) => item.id);

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const activeSection = useActiveSection(sectionIds);
  const activeLabel = navItems.find((item) => item.id === activeSection)?.label ?? activeSection;

  return (
    <div className="hidden lg:flex fixed left-4 xl:left-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3">
      <div className="relative w-[2px] h-40 bg-border/60 rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary to-secondary rounded-full origin-top"
          style={{ scaleY, height: '100%' }}
        />
      </div>
      <motion.div
        key={activeSection}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-mono text-[10px] text-muted-foreground whitespace-nowrap [writing-mode:vertical-lr] tracking-wider"
      >
        cd {activeLabel}
      </motion.div>
    </div>
  );
};

export default ScrollProgress;
