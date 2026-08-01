import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { certifi } from '../assets/assets';
import { ChevronRight, Eye } from 'lucide-react';
import RevealText from './RevealText';
import {
  SiJavascript, SiReact, SiAngular, SiExpress, SiMysql
} from 'react-icons/si';
import {
  FaBrain, FaPaintBrush, FaNetworkWired, FaUserTie, FaRobot, FaChartLine, FaChartBar
} from 'react-icons/fa';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  visible: { opacity: 1, clipPath: "inset(0 0 0 0)", transition: { duration: 0.8, ease: "easeOut" } }
};


// Tech-specific icon + color per certificate title
const certMeta = {
  'Angular7':         { Icon: SiAngular,     color: '#dd0031', bg: 'bg-red-500/10' },
  'AngularJS':        { Icon: SiAngular,     color: '#dd0031', bg: 'bg-red-500/10' },
  'ExpressJS':        { Icon: SiExpress,     color: '#888',    bg: 'bg-gray-500/10' },
  'JavaScript':       { Icon: SiJavascript,  color: '#f7df1e', bg: 'bg-yellow-500/10' },
  'ReactJS':          { Icon: SiReact,       color: '#61dafb', bg: 'bg-cyan-500/10' },
  'Data Science':     { Icon: FaChartLine,   color: '#a78bfa', bg: 'bg-violet-500/10' },
  'Machine Learning': { Icon: FaBrain,       color: '#a78bfa', bg: 'bg-violet-500/10' },
  'GenAI':            { Icon: FaRobot,       color: '#34d399', bg: 'bg-emerald-500/10' },
  'Power BI':         { Icon: FaChartBar,    color: '#f2c811', bg: 'bg-yellow-500/10' },
  'Computer Network': { Icon: FaNetworkWired,color: '#38bdf8', bg: 'bg-sky-500/10' },
  'MySQL':            { Icon: SiMysql,       color: '#00758f', bg: 'bg-sky-900/20' },
  'Human Resource':   { Icon: FaUserTie,     color: '#fb923c', bg: 'bg-orange-500/10' },
  'UI/UX':            { Icon: FaPaintBrush,  color: '#f472b6', bg: 'bg-pink-500/10' },
};

// Category definitions — named directly after the tech domain
const categoryDefinitions = [
  {
    id: 'javascript',
    name: 'javascript',
    label: 'JavaScript',
    Icon: SiJavascript,
    accentColor: 'text-yellow-400',
    borderColor: 'border-l-yellow-400',
    certs: ['JavaScript', 'ReactJS', 'Angular7', 'AngularJS', 'ExpressJS'],
  },
  {
    id: 'data-science',
    name: 'data-science',
    label: 'Data Science',
    Icon: FaBrain,
    accentColor: 'text-violet-400',
    borderColor: 'border-l-violet-400',
    certs: ['Data Science', 'Machine Learning'],
  },
  {
    id: 'ai-tools',
    name: 'ai-and-analytics',
    label: 'AI & Analytics',
    Icon: FaRobot,
    accentColor: 'text-emerald-400',
    borderColor: 'border-l-emerald-400',
    certs: ['GenAI', 'Power BI'],
  },
  {
    id: 'databases-networks',
    name: 'databases-and-networking',
    label: 'Databases & Networking',
    Icon: SiMysql,
    accentColor: 'text-sky-400',
    borderColor: 'border-l-sky-400',
    certs: ['MySQL', 'Computer Network'],
  },
  {
    id: 'design',
    name: 'ui-ux-design',
    label: 'UI/UX Design',
    Icon: FaPaintBrush,
    accentColor: 'text-pink-400',
    borderColor: 'border-l-pink-400',
    certs: ['UI/UX'],
  },
  {
    id: 'management',
    name: 'management',
    label: 'Management',
    Icon: FaUserTie,
    accentColor: 'text-orange-400',
    borderColor: 'border-l-orange-400',
    certs: ['Human Resource'],
  },
];

function TiltCard({ cert, onPreview }) {
  const { title, path } = cert;
  const meta = certMeta[title] || { Icon: null, color: '#888', bg: 'bg-border/20' };
  const { Icon, color, bg } = meta;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-80, 80], [8, -8]);
  const rotateY = useTransform(x, [-80, 80], [-8, 8]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseEnter = () => onPreview(cert);
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    onPreview(null);
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.85, y: 24 },
        visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 130, damping: 15 } }
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group flex flex-col items-center text-center p-5 rounded-xl glass glass-hover relative overflow-hidden cursor-default"
    >
      {/* subtle glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, ${color}18 0%, transparent 70%)` }}
      />

      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-muted-foreground">
        <Eye size={13} />
      </div>

      <div
        className={`w-11 h-11 rounded-full ${bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
        style={{ boxShadow: `0 0 0 1px ${color}30` }}
      >
        {Icon && <Icon size={22} style={{ color }} />}
      </div>

      <h3 className="font-mono text-xs sm:text-sm text-foreground leading-snug">{title}</h3>
    </motion.div>
  );
}

const Certificates = () => {
  const [openCategory, setOpenCategory] = useState('javascript');
  const [previewCert, setPreviewCert] = useState(null);

  // Resolve full cert objects (title + file path) from the certifi array
  const groups = categoryDefinitions.map(def => ({
    ...def,
    resolvedCerts: def.certs
      .map(title => certifi.find(c => c.title === title))
      .filter(Boolean),
  })).filter(g => g.resolvedCerts.length > 0);

  const toggle = (id) => setOpenCategory(prev => prev === id ? null : id);

  return (
    <section id="certificate" className="w-full scroll-mt-24">
      <div className="flex flex-col gap-4 mb-12">
        <motion.span
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionLabelVariants}
          className="font-mono text-secondary inline-block"
        >
          06. // CREDENTIALS
        </motion.span>
        <RevealText as="h2" text="Certifications" className="text-3xl md:text-5xl font-bold text-foreground" />
      </div>

      <div className="w-full max-w-4xl mx-auto space-y-3">
        {groups.map((group, i) => {
          const isOpen = openCategory === group.id;
          const { Icon: CategoryIcon } = group;

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.05 }}
            >
              <button
                onClick={() => toggle(group.id)}
                className={`w-full flex items-center justify-between p-4 bg-card/40 backdrop-blur-xl border transition-all duration-200 ${
                  isOpen
                    ? `border-white/10 border-l-2 ${group.borderColor}`
                    : `border-white/10 hover:border-l-2 hover:${group.borderColor}`
                }`}
              >
                <div className="flex items-center gap-3 font-mono min-w-0">
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                    className="text-secondary flex-shrink-0"
                  >
                    <ChevronRight size={16} />
                  </motion.span>
                  <span className="text-muted-foreground text-sm flex-shrink-0">~/certs/</span>
                  <span className={`text-sm sm:text-base font-semibold truncate ${isOpen ? group.accentColor : 'text-foreground'}`}>
                    {group.name}
                  </span>
                  <span className="text-muted-foreground text-xs flex-shrink-0 hidden sm:inline">
                    ({group.resolvedCerts.length})
                  </span>
                </div>
                <div className={`${group.accentColor} opacity-70 flex-shrink-0`}>
                  <CategoryIcon size={18} />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 120, damping: 22 }}
                    className="overflow-hidden bg-card/20 backdrop-blur-xl border-x border-b border-white/10"
                  >
                    <motion.div
                      variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } }
                      }}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-6"
                    >
                      {group.resolvedCerts.map((cert) => (
                        <TiltCard key={cert.title} cert={cert} onPreview={setPreviewCert} />
                      ))}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Hover preview panel — shows the actual certificate file, no click required */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            key={previewCert.title}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="hidden lg:flex fixed bottom-6 right-6 z-40 flex-col w-80 h-[26rem] rounded-2xl glass shadow-2xl shadow-primary/20 overflow-hidden pointer-events-none"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5 flex-shrink-0">
              <Eye size={13} className="text-muted-foreground flex-shrink-0" />
              <span className="font-mono text-xs text-muted-foreground truncate">~/certs/{previewCert.title}</span>
            </div>
            <div className="flex-1 bg-background/60">
              {previewCert.path.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  src={`${previewCert.path}#toolbar=0&navpanes=0&scrollbar=0`}
                  title={previewCert.title}
                  className="w-full h-full"
                />
              ) : (
                <img
                  src={previewCert.path}
                  alt={previewCert.title}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
