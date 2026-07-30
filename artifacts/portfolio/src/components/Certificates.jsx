import React from 'react';
import { motion } from 'framer-motion';
import { certifi } from '../assets/assets';
import { Award, ExternalLink } from 'lucide-react';

const Certificates = () => {
  return (
    <section id="certificate" className="w-full scroll-mt-24">
      <div className="flex flex-col gap-4 mb-12">
        <span className="font-mono text-secondary">05. // CREDENTIALS</span>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground">Certifications</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {certifi.map(({ title, path, icon: Icon }, index) => (
          <motion.a
            href={path}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            key={index}
            className="group flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-muted transition-all relative overflow-hidden"
          >
            <div className="absolute top-3 right-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              <ExternalLink size={16} />
            </div>
            
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
              {Icon ? <Icon size={24} /> : <Award size={24} />}
            </div>
            
            <h3 className="font-mono text-sm text-foreground mb-1">{title}</h3>
            <span className="text-xs text-muted-foreground">Verified Record</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
