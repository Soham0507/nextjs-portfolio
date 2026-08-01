import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  SiHtml5, SiCss as SiCss3, SiJavascript, SiTypescript, SiReact,
  SiNextdotjs, SiAngular, SiTailwindcss, SiBootstrap,
  SiNodedotjs, SiExpress, SiPhp,
  SiMysql, SiMongodb, SiFirebase,
  SiGit, SiFigma, SiVite, SiRedux,
} from 'react-icons/si';
import { FaPython, FaCode } from 'react-icons/fa';
import RevealText from './RevealText';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
  visible: { opacity: 1, clipPath: 'inset(0 0 0 0)', transition: { duration: 0.8, ease: 'easeOut' } },
};

const groups = [
  {
    id: 'frontend',
    label: 'frontend',
    color: '#818cf8',        // indigo
    skills: [
      { name: 'HTML5',       Icon: SiHtml5,      color: '#e34f26' },
      { name: 'CSS3',        Icon: SiCss3,       color: '#1572b6' },
      { name: 'JavaScript',  Icon: SiJavascript, color: '#f7df1e' },
      { name: 'TypeScript',  Icon: SiTypescript, color: '#3178c6' },
      { name: 'React',       Icon: SiReact,      color: '#61dafb' },
      { name: 'Next.js',     Icon: SiNextdotjs,  color: '#fff' },
      { name: 'Angular',     Icon: SiAngular,    color: '#dd0031' },
      { name: 'Tailwind',    Icon: SiTailwindcss,color: '#38bdf8' },
      { name: 'Bootstrap',   Icon: SiBootstrap,  color: '#7952b3' },
    ],
  },
  {
    id: 'backend',
    label: 'backend',
    color: '#34d399',        // emerald
    skills: [
      { name: 'Node.js',  Icon: SiNodedotjs, color: '#68a063' },
      { name: 'Express',  Icon: SiExpress,   color: '#888' },
      { name: 'PHP',      Icon: SiPhp,       color: '#777bb4' },
      { name: 'Python',   Icon: FaPython,    color: '#3776ab' },
      { name: 'C',        Icon: FaCode,      color: '#a8b9cc' },
    ],
  },
  {
    id: 'database',
    label: 'database',
    color: '#f59e0b',        // amber
    skills: [
      { name: 'MySQL',    Icon: SiMysql,    color: '#00758f' },
      { name: 'MongoDB',  Icon: SiMongodb,  color: '#4db33d' },
      { name: 'Firebase', Icon: SiFirebase, color: '#ffca28' },
    ],
  },
  {
    id: 'tools',
    label: 'tools',
    color: '#f472b6',        // pink
    skills: [
      { name: 'Git',    Icon: SiGit,   color: '#f05032' },
      { name: 'Figma',  Icon: SiFigma, color: '#a259ff' },
      { name: 'Vite',   Icon: SiVite,  color: '#646cff' },
      { name: 'Redux',  Icon: SiRedux, color: '#764abc' },
    ],
  },
];

function SkillChip({ name, Icon, color, index }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.88 },
        visible: {
          opacity: 1, y: 0, scale: 1,
          transition: { type: 'spring', stiffness: 140, damping: 14, delay: index * 0.04 },
        },
      }}
      whileHover={{ y: -4, scale: 1.06 }}
      className="group flex flex-col items-center gap-2 p-3 rounded-xl glass
                 hover:border-white/20 transition-colors cursor-default relative overflow-hidden"
    >
      {/* glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-xl pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, ${color}20 0%, transparent 70%)` }}
      />
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center"
        style={{ background: `${color}18`, boxShadow: `0 0 0 1px ${color}30` }}
      >
        <Icon size={20} style={{ color }} />
      </div>
      <span className="font-mono text-[11px] text-muted-foreground group-hover:text-foreground transition-colors text-center leading-tight">
        {name}
      </span>
    </motion.div>
  );
}

const Skills = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const compileProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const compileScaleX = useTransform(compileProgress, [0, 1], [0, 1]);
  const compilePercent = useTransform(compileProgress, (v) => `${Math.round(Math.min(Math.max(v, 0), 1) * 100)}%`);

  return (
  <section id="skills" ref={sectionRef} className="w-full scroll-mt-24">
    {/* Heading */}
    <div className="flex flex-col gap-4 mb-8">
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={sectionLabelVariants}
        className="font-mono text-secondary inline-block"
      >
        02. // TECH_STACK
      </motion.span>
      <RevealText as="h2" text="Skills" className="text-3xl md:text-5xl font-bold text-foreground" />
    </div>

    {/* Scroll-linked compile progress */}
    <div className="flex items-center gap-3 mb-8 font-mono text-xs text-muted-foreground">
      <span className="flex-shrink-0">$ compiling stack</span>
      <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-secondary origin-left rounded-full"
          style={{ scaleX: compileScaleX }}
        />
      </div>
      <motion.span className="flex-shrink-0 tabular-nums w-9 text-right">{compilePercent}</motion.span>
    </div>

    <div className="space-y-8">
      {groups.map((group) => (
        <motion.div
          key={group.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 100, damping: 18 }}
          className="rounded-2xl glass p-6"
        >
          {/* Group label */}
          <div className="flex items-center gap-3 mb-5">
            <span
              className="font-mono text-xs px-2 py-0.5 rounded border"
              style={{ color: group.color, borderColor: `${group.color}40`, background: `${group.color}10` }}
            >
              ~/{group.label}
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Chips */}
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-3"
          >
            {group.skills.map((skill, i) => (
              <SkillChip key={skill.name} {...skill} index={i} />
            ))}
          </motion.div>
        </motion.div>
      ))}
    </div>
  </section>
  );
};

export default Skills;
