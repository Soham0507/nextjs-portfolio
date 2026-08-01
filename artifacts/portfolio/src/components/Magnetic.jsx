import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const Magnetic = ({ children, className = '', as = 'div', radius = 90, strength = 0.4, ...props }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    const handleMove = (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const effectiveRadius = radius + Math.max(rect.width, rect.height) / 2;

      if (dist < effectiveRadius) {
        const pull = 1 - dist / effectiveRadius;
        x.set(dx * strength * pull);
        y.set(dy * strength * pull);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [radius, strength, x, y]);

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag ref={ref} style={{ x: springX, y: springY }} className={className} {...props}>
      {children}
    </MotionTag>
  );
};

export default Magnetic;
