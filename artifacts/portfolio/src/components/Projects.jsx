import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation } from 'swiper/modules';
import { assets, workData } from '../assets/assets';
import { Briefcase, Calendar, Code2, ChevronLeft, ChevronRight } from 'lucide-react';
import RevealText from './RevealText';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
  visible: { opacity: 1, clipPath: 'inset(0 0 0 0)', transition: { duration: 0.8, ease: 'easeOut' } },
};

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 15 } },
};

const companiesData = [
  {
    id: 'jsw',
    name: 'JSW (Jindal South West)',
    role: 'Web Developer Intern',
    date: 'Jun 2023 · 1 mo',
    projects: [
      {
        title: 'DIY Ideas Platform',
        type: 'Website',
        description: 'A full-stack platform showcasing DIY ideas engineered to be accessible and engaging for all age groups. Architected responsive layouts, implemented dynamic content rendering, and optimized database queries.',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap'],
        image: assets.internship,
      },
    ],
  },
  {
    id: " CODTech IT Solutions",
    name: "CODTech IT Solutions",
    role: "Power BI Intern",
    date: "Dec 2024 · 1 mo",
    projects:[
      {
        title: 'Power BI Dashboard',
        type:'Analysis',
      description:
      'Completed a Power BI internship focused on business intelligence and data visualization. Designed interactive dashboards, transformed raw datasets using Power Query, created DAX measures, and generated insightful reports to support data-driven decision making.',
    tech: [
      'Power BI',
      'DAX',
      'Power Query',
      'Data Visualization',
    ],
    image: "https://picsum.photos/800/600?random=2",
    }
    ]  
  },
  {
    id: 'citrus',
    name: 'Citrus Innovations',
    role: 'Frontend Intern',
    date: 'Jan 2025 – May 2025 · 5 mo',
    projects: [
      {
        title: 'Basketball Game',
        type: 'Game',
        description: 'Interactive web-based basketball game with physics-based mechanics and responsive canvas rendering. Focused on delivering fluid user interactions and 60fps animations.',
        tech: ['React', 'Canvas API', 'Framer Motion', 'Tailwind CSS'],
        image: 'https://picsum.photos/seed/basketball/800/500',
      },
      {
        title: 'Soccer Game',
        type: 'Game',
        description: 'Interactive web-based soccer game featuring real-time state management, score tracking, and immersive player feedback animations.',
        tech: ['React', 'Zustand', 'Framer Motion', 'CSS3'],
        image: 'https://picsum.photos/seed/soccer/800/500',
      },
      {
        title: 'Requisor.ai',
        type: 'Website',
        description: 'AI-powered recruitment and applicant tracking platform interface, enabling seamless resume parsing, candidate filtering, and HR management flows.',
        tech: ['React', 'Tailwind CSS', 'Redux', 'REST API'],
        image: 'https://picsum.photos/seed/requisor/800/500',
      },
      {
        title: 'Squirrel Space',
        type: 'Website',
        description: 'Community platform designed for students and developers to collaborate, share resources, and build professional networks in a structured environment.',
        tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
        image: 'https://picsum.photos/seed/squirrel/800/500',
      },
      {
        title: 'Lexus Quiz',
        type: 'Website',
        description: 'Interactive promotional quiz application for Lexus, meticulously designed for high conversion rates, accessibility, and fluid user experience.',
        tech: ['React', 'Framer Motion', 'Tailwind CSS', 'Vite'],
        image: 'https://picsum.photos/seed/lexus/800/500',
      },
    ],
  },
  {
    id: 'leo',
    name: 'Leo Homes',
    role: 'Frontend Intern',
    date: 'Jun 2025 · 1 mo',
    projects: [
      {
        title: 'Real Estate Portal',
        type: 'Website',
        description: 'Property listing and management portal for Leo Homes, featuring advanced search filtering, dynamic image galleries, and lead generation forms.',
        tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
        image: 'https://picsum.photos/seed/leohomes/800/500',
      },
    ],
  },
];

function GroupLabel({ label, icon }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="font-mono text-xs px-2 py-0.5 rounded border border-primary/40 text-primary bg-primary/10 flex items-center gap-1.5">
        {icon}
        {label}
      </span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

function InternshipTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const spineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={containerRef} className="relative mb-24">
      {/* Timeline Spine — static track + scroll-scrubbed fill */}
      <div className="hidden md:block absolute left-[15px] top-8 bottom-0 w-[2px] bg-border" />
      <motion.div
        className="hidden md:block absolute left-[15px] top-8 bottom-0 w-[2px] bg-gradient-to-b from-primary to-secondary origin-top shadow-[0_0_8px_hsl(var(--primary))]"
        style={{ scaleY: spineProgress }}
      />

      <div className="space-y-32">
        {companiesData.map((company) => (
          <div key={company.id} className="relative md:pl-12">
            {/* Glowing Dot on Timeline */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
              className="hidden md:block absolute left-[11px] top-6 w-[10px] h-[10px] rounded-full bg-primary shadow-[0_0_12px_var(--primary)] z-10"
            />

            {/* Company Header */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="mb-12"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{company.name}</h3>
              <div className="flex flex-wrap items-center gap-4 text-sm font-mono">
                <span className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3 py-1 rounded-md border border-primary/20">
                  <Briefcase size={14} />
                  {company.role}
                </span>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <Calendar size={14} />
                  {company.date}
                </span>
              </div>
            </motion.div>

            {/* Company Projects */}
            <div className="space-y-20">
              {company.projects.map((proj, pIndex) => {
                const isEven = pIndex % 2 === 0;

                return (
                  <motion.div
                    key={proj.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className={`flex flex-col gap-8 items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Text Content */}
                    <motion.div
                      variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
                      }}
                      className="flex-1 space-y-6 w-full"
                    >
                      <motion.div variants={textVariants} className="flex items-center gap-3 font-mono text-xs">
                        <span className="text-secondary opacity-70">0{pIndex + 1}.</span>
                        <span className="px-2 py-0.5 rounded glass text-muted-foreground">{proj.type}</span>
                      </motion.div>

                      <motion.h4 variants={textVariants} className="text-2xl md:text-3xl font-bold text-foreground">{proj.title}</motion.h4>

                      <motion.p variants={textVariants} className="text-muted-foreground leading-relaxed text-lg">
                        {proj.description}
                      </motion.p>

                      <motion.div
                        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
                        className="flex flex-wrap gap-2 pt-2"
                      >
                        {proj.tech.map((t, i) => (
                          <motion.span variants={textVariants} key={i} className="text-xs font-mono px-3 py-1.5 rounded-md glass glass-hover text-foreground cursor-default">
                            {t}
                          </motion.span>
                        ))}
                      </motion.div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, x: isEven ? 40 : -40, rotate: isEven ? -2 : 2 },
                        visible: { opacity: 1, x: 0, rotate: 0, transition: { type: 'spring', stiffness: 80, damping: 20 } },
                      }}
                      className="flex-1 w-full"
                    >
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden glass shadow-[inset_0_0_40px_rgba(0,0,0,0.5)] group p-2">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none z-10 mix-blend-overlay"></div>
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover rounded-lg filter grayscale-[0.8] contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 relative z-0"
                        />
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PersonalCarousel() {
  const [, setActiveIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ type: 'spring', stiffness: 70, damping: 20, delay: 0.2 }}
      className="relative w-full"
    >
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
          slideShadows: false,
        }}
        navigation={{
          nextEl: '.projects-next',
          prevEl: '.projects-prev',
        }}
        modules={[EffectCoverflow, Navigation]}
        className="w-full pb-16"
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {workData.map((project, index) => (
          <SwiperSlide key={index} className="max-w-[320px] sm:max-w-[400px]">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden glass group cursor-pointer shadow-xl">
              <img
                src={typeof project.bgImage === 'string' ? project.bgImage : project.bgImage.src}
                alt={project.description}
                className="w-full h-full object-cover filter grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-300"></div>

              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="font-mono text-xs text-primary mb-2">{project.title.trim()}</div>
                <h3 className="text-xl font-bold text-foreground mb-1">{project.description.trim()}</h3>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex justify-center gap-4 mt-8 relative z-10">
        <button className="projects-prev w-12 h-12 rounded-full glass glass-hover flex items-center justify-center text-muted-foreground hover:text-foreground transition-all cursor-pointer">
          <ChevronLeft size={24} />
        </button>
        <button className="projects-next w-12 h-12 rounded-full glass glass-hover flex items-center justify-center text-muted-foreground hover:text-foreground transition-all cursor-pointer">
          <ChevronRight size={24} />
        </button>
      </div>
    </motion.div>
  );
}

const Projects = () => {
  return (
    <section id="projects" className="w-full scroll-mt-24">
      <div className="flex flex-col gap-4 mb-16">
        <motion.span
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={sectionLabelVariants}
          className="font-mono text-secondary inline-block"
        >
          05. // PROJECTS
        </motion.span>
        <RevealText as="h2" text="Build Log" className="text-3xl md:text-5xl font-bold text-foreground" />
      </div>

      <GroupLabel label="~/internships" icon={<Briefcase size={12} />} />
      <InternshipTimeline />

      <GroupLabel label="~/personal-and-academic" icon={<Code2 size={12} />} />
      <PersonalCarousel />
    </section>
  );
};

export default Projects;
