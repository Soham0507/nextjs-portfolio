import React from 'react';
import { motion } from 'framer-motion';
import { infoList, toolsData } from '../assets/assets';
import RevealText from './RevealText';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  visible: { opacity: 1, clipPath: "inset(0 0 0 0)", transition: { duration: 0.8, ease: "easeOut" } }
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const infoCardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

const toolVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 150, damping: 12 } }
};

const About = () => {
  return (
    <section id="about" className="w-full scroll-mt-24">
      <div className="flex flex-col gap-4 mb-12">
        <motion.span
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionLabelVariants}
          className="font-mono text-secondary inline-block"
        >
          01. // ABOUT_ME
        </motion.span>
        <RevealText as="h2" text="System Overview" className="text-3xl md:text-5xl font-bold text-foreground" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="space-y-6 text-muted-foreground leading-relaxed text-lg"
        >
          <motion.p variants={infoCardVariants}>
            I have experience in various programming languages and frameworks, and I am always eager to learn more. 
            My goal is to create efficient and user-friendly applications that make a positive impact on people's lives.
          </motion.p>
          <motion.p variants={infoCardVariants}>
            Whether it's building responsive frontends, designing intuitive UI/UX, or training machine learning models, I approach every project with a systematic, detail-oriented mindset.
          </motion.p>

          <div className="pt-6">
            <motion.h4 variants={infoCardVariants} className="font-mono text-sm text-foreground mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-border"></span>
              TECH_STACK
            </motion.h4>
            <motion.div variants={containerVariants} className="flex flex-wrap gap-4">
              {toolsData.map((tool, index) => (
                <motion.div variants={toolVariants} key={index} className="w-12 h-12 rounded-lg glass glass-hover flex items-center justify-center group cursor-pointer">
                  <img src={tool} alt="tool" className="w-6 h-6 group-hover:scale-110 transition-transform filter brightness-0 invert opacity-70 group-hover:opacity-100" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {infoList.map(({ icon, title, description }, index) => (
            <motion.div variants={infoCardVariants} key={index} className="p-6 rounded-xl glass glass-hover group flex flex-col gap-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:border-primary/50 transition-colors">
                <img src={icon} alt={title} className="w-5 h-5 filter brightness-0 invert opacity-70 group-hover:opacity-100" />
              </div>
              <div>
                <h3 className="text-foreground font-semibold mb-2 font-mono">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About;