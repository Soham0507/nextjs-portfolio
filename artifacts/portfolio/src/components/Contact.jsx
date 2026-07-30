import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { motion } from 'framer-motion';
import { Terminal, Send, Mail, Phone, MapPin } from 'lucide-react';

const sectionLabelVariants = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  visible: { opacity: 1, clipPath: "inset(0 0 0 0)", transition: { duration: 0.8, ease: "easeOut" } }
};

const sectionHeadingVariants = {
  hidden: { y: "100%" },
  visible: { y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

const formContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

const formInputVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 120, damping: 15 } }
};

const Contact = () => {
  const [state, handleSubmit] = useForm("mnnvovrr");

  return (
    <section id="contact" className="w-full scroll-mt-24">
      <motion.div 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-col gap-4 mb-12"
      >
        <motion.span variants={sectionLabelVariants} className="font-mono text-secondary inline-block">07. // CONNECTION</motion.span>
        <div className="overflow-hidden pb-2">
          <motion.h2 variants={sectionHeadingVariants} className="text-3xl md:text-5xl font-bold text-foreground">
            Ping Me
          </motion.h2>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 90, damping: 20 }}
          className="lg:col-span-2 space-y-8"
        >
          <p className="text-muted-foreground leading-relaxed text-lg mb-8">
            Whether you have a question or just want to say hi, my inbox is always open. 
            I'll try my best to get back to you!
          </p>

          <div className="space-y-6 font-mono">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">EMAIL</div>
                <div className="text-sm text-foreground">sohammhatre0507@gmail.com</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Phone size={24} />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">PHONE</div>
                <div className="text-sm text-foreground">+91 8180022147</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">LOCATION</div>
                <div className="text-sm text-foreground">Alibag, Maharashtra, India</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Terminal Form */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 90, damping: 20 }}
          className="lg:col-span-3"
        >
          <div className="rounded-xl overflow-hidden bg-card border border-border shadow-2xl">
            {/* Terminal Header */}
            <div className="bg-muted px-4 py-3 flex items-center gap-2 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-destructive/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-secondary/80"></div>
              <div className="mx-auto font-mono text-xs text-muted-foreground flex items-center gap-2">
                <Terminal size={14} />
                message.sh
              </div>
            </div>

            <div className="p-6 md:p-8">
              {state.succeeded ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring" }}
                  className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-secondary/20 text-secondary flex items-center justify-center mb-4">
                    <Send size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Message Transmitted!</h3>
                  <p className="text-muted-foreground">ACK received. I will respond to your ping shortly.</p>
                </motion.div>
              ) : (
                <motion.form 
                  variants={formContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  onSubmit={handleSubmit} 
                  className="space-y-6 font-mono text-sm"
                >
                  <motion.div variants={formInputVariants} className="space-y-2">
                    <label htmlFor="name" className="text-muted-foreground flex items-center gap-2">
                      <span className="text-primary">❯</span> Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/50"
                      placeholder="John Doe"
                    />
                  </motion.div>

                  <motion.div variants={formInputVariants} className="space-y-2">
                    <label htmlFor="email" className="text-muted-foreground flex items-center gap-2">
                      <span className="text-primary">❯</span> Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/50"
                      placeholder="john@example.com"
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-destructive text-xs mt-1" />
                  </motion.div>

                  <motion.div variants={formInputVariants} className="space-y-2">
                    <label htmlFor="message" className="text-muted-foreground flex items-center gap-2">
                      <span className="text-primary">❯</span> Payload
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      required
                      className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none placeholder:text-muted-foreground/50"
                      placeholder="Hello World..."
                    ></textarea>
                    <ValidationError prefix="Message" field="message" errors={state.errors} className="text-destructive text-xs mt-1" />
                  </motion.div>

                  <motion.button
                    variants={formInputVariants}
                    type="submit"
                    disabled={state.submitting}
                    className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground py-3 px-6 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                  >
                    <Send size={18} />
                    {state.submitting ? 'Transmitting...' : 'Send Payload'}
                  </motion.button>
                </motion.form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;