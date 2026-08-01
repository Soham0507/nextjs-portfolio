import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-accent)'];
let rippleId = 0;

const ClickRipple = () => {
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handleClick = (e) => {
      const id = ++rippleId;
      const color = COLORS[id % COLORS.length];
      setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY, color }]);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const remove = (id) => setRipples((prev) => prev.filter((r) => r.id !== id));

  return (
    <div className="fixed inset-0 z-[90] pointer-events-none overflow-hidden">
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ opacity: 0.6, scale: 0 }}
            animate={{ opacity: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            onAnimationComplete={() => remove(r.id)}
            style={{
              position: 'absolute',
              left: r.x,
              top: r.y,
              width: 60,
              height: 60,
              marginLeft: -30,
              marginTop: -30,
              borderRadius: '9999px',
              border: `1.5px solid ${r.color}`,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ClickRipple;
