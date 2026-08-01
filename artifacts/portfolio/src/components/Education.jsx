import { motion } from 'framer-motion';
import { GraduationCap, CalendarDays, MapPin, BookOpen } from 'lucide-react';
import RevealText from './RevealText';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
  visible: { opacity: 1, clipPath: 'inset(0 0 0 0)', transition: { duration: 0.8, ease: 'easeOut' } },
};

const educationData = [
  {
    degree: 'B.Tech in Computer Engineering',
    institution: 'Pillai College of Engineering',   // ← update if needed
    location: 'Navi Mumbai, Maharashtra',
    duration: '2022 – 2026',
    grade: '8.5 CGPA',                              // ← update if needed
    courses: ['Data Structures', 'Web Development', 'Machine Learning', 'Database Systems', 'Computer Networks', 'Operating Systems'],
    color: '#818cf8',   // indigo accent
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Junior College of Science',        // ← update if needed
    location: 'Maharashtra',
    duration: '2020 – 2022',
    grade: '78%',                                   // ← update if needed
    courses: ['Physics', 'Chemistry', 'Mathematics', 'Information Technology'],
    color: '#34d399',   // emerald accent
  },
];

function EducationCard({ item, index }) {
  const { degree, institution, location, duration, grade, courses, color } = item;

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 18, delay: index * 0.1 }}
      className="relative rounded-2xl glass glass-hover p-6 md:p-8 overflow-hidden group"
    >
      {/* background glow */}
      <div
        className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: `${color}18` }}
      />

      {/* top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />

      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${color}15`, boxShadow: `0 0 0 1px ${color}30` }}
          >
            <GraduationCap size={24} style={{ color }} />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold text-foreground leading-snug">{degree}</h3>
            <p className="font-mono text-sm mt-1" style={{ color }}>{institution}</p>
          </div>
        </div>

        {/* Grade badge */}
        <div
          className="self-start flex-shrink-0 font-mono text-sm font-semibold px-3 py-1.5 rounded-lg border"
          style={{ color, borderColor: `${color}40`, background: `${color}10` }}
        >
          {grade}
        </div>
      </div>

      {/* Meta row */}
      <div className="flex flex-wrap gap-4 mb-6 text-muted-foreground text-sm font-mono">
        <span className="flex items-center gap-1.5">
          <CalendarDays size={14} className="flex-shrink-0" />
          {duration}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin size={14} className="flex-shrink-0" />
          {location}
        </span>
      </div>

      {/* Coursework */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <BookOpen size={13} className="text-muted-foreground" />
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Relevant Coursework</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {courses.map((course) => (
            <span
              key={course}
              className="font-mono text-xs px-2 py-0.5 rounded border border-border bg-card/60 text-muted-foreground"
            >
              {course}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

const Education = () => (
  <section id="education" className="w-full scroll-mt-24">
    <div className="flex flex-col gap-4 mb-12">
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={sectionLabelVariants}
        className="font-mono text-secondary inline-block"
      >
        03. // EDUCATION
      </motion.span>
      <RevealText as="h2" text="Academic Background" className="text-3xl md:text-5xl font-bold text-foreground" />
    </div>

    <div className="flex flex-col gap-6">
      {educationData.map((item, i) => (
        <EducationCard key={item.degree} item={item} index={i} />
      ))}
    </div>
  </section>
);

export default Education;
