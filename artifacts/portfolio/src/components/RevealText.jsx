import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035 } },
};

const wordVariants = {
  hidden: { opacity: 0, y: 26, rotateX: -50, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 130, damping: 16 },
  },
};

const RevealText = ({ text, as = 'h2', className = '' }) => {
  const words = text.split(' ');
  const MotionTag = motion[as] ?? motion.span;

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={containerVariants}
      className={className}
      style={{ perspective: 800 }}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={wordVariants} className="inline-block" style={{ marginRight: '0.25em' }}>
          {word}
        </motion.span>
      ))}
    </MotionTag>
  );
};

export default RevealText;
