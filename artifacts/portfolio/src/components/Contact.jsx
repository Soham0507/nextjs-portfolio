import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { motion } from 'framer-motion';
import { Terminal, Send, Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [state, handleSubmit] = useForm("mnnvovrr");

  return (
    <section id="contact" className="w-full scroll-mt-24">
      <div className="flex flex-col gap-4 mb-12">
        <span className="font-mono text-secondary">07. // CONNECTION</span>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground">Ping Me</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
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
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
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
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-secondary/20 text-secondary flex items-center justify-center mb-4">
                    <Send size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Message Transmitted!</h3>
                  <p className="text-muted-foreground">ACK received. I will respond to your ping shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 font-mono text-sm">
                  <div className="space-y-2">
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
                  </div>

                  <div className="space-y-2">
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
                  </div>

                  <div className="space-y-2">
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
                  </div>

                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground py-3 px-6 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                  >
                    <Send size={18} />
                    {state.submitting ? 'Transmitting...' : 'Send Payload'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
