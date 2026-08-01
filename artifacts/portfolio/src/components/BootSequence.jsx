import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BOOT_LINES = [
  { text: '$ ssh soham@portfolio.sh', delay: 0 },
  { text: 'Connecting...', delay: 250 },
  { text: '[ok] loading modules', delay: 500 },
  { text: '[ok] mounting components', delay: 750 },
  { text: '[ok] compiling profile.exe', delay: 1000 },
  { text: '[ok] starting server on :443', delay: 1250 },
  { text: 'Welcome back.', delay: 1600 },
];

const SESSION_KEY = 'soham-portfolio-booted';

const BootSequence = () => {
  const [visible, setVisible] = useState(false);
  const [lineCount, setLineCount] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    setVisible(true);
    const timers = BOOT_LINES.map((line, i) =>
      setTimeout(() => setLineCount(i + 1), line.delay),
    );

    const finish = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem(SESSION_KEY, '1');
    }, 2400);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finish);
    };
  }, []);

  const skip = () => {
    setVisible(false);
    sessionStorage.setItem(SESSION_KEY, '1');
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          onClick={skip}
          className="fixed inset-0 z-[200] bg-background flex items-center justify-center cursor-pointer px-6"
        >
          <div className="w-full max-w-lg font-mono text-sm space-y-1.5">
            {BOOT_LINES.slice(0, lineCount).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className={line.text.startsWith('[ok]') ? 'text-secondary' : 'text-muted-foreground'}
              >
                {line.text.startsWith('[ok]') ? (
                  <>
                    <span className="text-secondary">[ok]</span>
                    <span className="text-foreground">{line.text.slice(4)}</span>
                  </>
                ) : (
                  <span className={line.text.startsWith('$') ? 'text-primary' : 'text-foreground'}>
                    {line.text}
                  </span>
                )}
              </motion.div>
            ))}
            <span className="inline-block w-2 h-4 bg-primary/80 animate-[ping_1s_steps(2,start)_infinite] align-middle" />
          </div>
          <span className="absolute bottom-8 font-mono text-[11px] text-muted-foreground/60">
            click to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootSequence;
