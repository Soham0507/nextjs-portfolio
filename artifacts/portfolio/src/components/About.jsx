import React from 'react';
import { motion } from 'framer-motion';
import { infoList, toolsData } from '../assets/assets';

const About = () => {
  return (
    <section id="about" className="w-full scroll-mt-24">
      <div className="flex flex-col gap-4 mb-12">
        <span className="font-mono text-secondary">01. // ABOUT_ME</span>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground">System Overview</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-muted-foreground leading-relaxed text-lg"
        >
          <p>
            I have experience in various programming languages and frameworks, and I am always eager to learn more. 
            My goal is to create efficient and user-friendly applications that make a positive impact on people's lives.
          </p>
          <p>
            Whether it's building responsive frontends, designing intuitive UI/UX, or training machine learning models, I approach every project with a systematic, detail-oriented mindset.
          </p>

          <div className="pt-6">
            <h4 className="font-mono text-sm text-foreground mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-border"></span>
              TECH_STACK
            </h4>
            <div className="flex flex-wrap gap-4">
              {toolsData.map((tool, index) => (
                <div key={index} className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center hover:border-primary/50 hover:bg-muted transition-colors group">
                  <img src={tool} alt="tool" className="w-6 h-6 group-hover:scale-110 transition-transform filter brightness-0 invert opacity-70 group-hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {infoList.map(({ icon, title, description }, index) => (
            <div key={index} className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors group flex flex-col gap-4">
              <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center border border-border group-hover:border-primary/50 transition-colors">
                <img src={icon} alt={title} className="w-5 h-5 filter brightness-0 invert opacity-70 group-hover:opacity-100" />
              </div>
              <div>
                <h3 className="text-foreground font-semibold mb-2 font-mono">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About;
