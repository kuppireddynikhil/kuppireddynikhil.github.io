import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from "lucide-react";

export const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
  };

  return (
    <section id="contact" className="w-screen py-20 relative z-10 bg-[#0a0e27]">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-7xl">
        <div className="mb-16 text-center" ref={ref}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-poppins font-bold mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-green">Let's Collaborate</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 w-24 bg-gradient-to-r from-neon-purple to-neon-green mx-auto rounded-full origin-left"
          />
          <p className="mt-6 text-gray-400 max-w-md mx-auto">
            Open for opportunities, collaborations, and discussions about AI, ML, and data science.
          </p>
        </div>

        <div className="flex flex-col gap-12 max-w-5xl mx-auto ">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full flex flex-row gap-6 justify-center items-center flex-wrap"
          >
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=knikhilreddy2@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-[#11152c] border border-white/5 hover:border-electric-blue/50 hover:bg-electric-blue/5 transition-all group">
              <div className="w-12 h-12 rounded-full bg-[#0a0e27] flex items-center justify-center text-electric-blue group-hover:scale-110 transition-transform">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="font-mono text-sm text-gray-500 mb-1">Email</h4>
                <p className="text-white font-medium">knikhilreddy2@gmail.com</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/nikhil-kuppireddy/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-[#11152c] border border-white/5 hover:border-neon-purple/50 hover:bg-neon-purple/5 transition-all group">
              <div className="w-12 h-12 rounded-full bg-[#0a0e27] flex items-center justify-center text-neon-purple group-hover:scale-110 transition-transform">
                <Linkedin size={20} />
              </div>
              <div>
                <h4 className="font-mono text-sm text-gray-500 mb-1">LinkedIn</h4>
                <p className="text-white font-medium">/in/nikhilkuppireddy</p>
              </div>
            </a>

            <a href="https://github.com/kuppireddynikhil" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-[#11152c] border border-white/5 hover:border-white/50 hover:bg-white/5 transition-all group">
              <div className="w-12 h-12 rounded-full bg-[#0a0e27] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Github size={20} />
              </div>
              <div>
                <h4 className="font-mono text-sm text-gray-500 mb-1">GitHub</h4>
                <p className="text-white font-medium">@nikhilkuppireddy</p>
              </div>
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full lg:w-2/3"
          >
            {/* <form onSubmit={handleSubmit} className="bg-[#11152c] p-8 rounded-2xl border border-white/5 flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative group">
                  <input type="text" id="name" required className="w-full bg-transparent border-b-2 border-white/10 py-2 px-1 text-white focus:outline-none focus:border-electric-blue transition-colors peer" placeholder=" " />
                  <label htmlFor="name" className="absolute left-1 top-2 text-gray-500 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-electric-blue transition-all peer-valid:text-xs peer-valid:-top-4">Name</label>
                </div>
                <div className="relative group">
                  <input type="email" id="email" required className="w-full bg-transparent border-b-2 border-white/10 py-2 px-1 text-white focus:outline-none focus:border-electric-blue transition-colors peer" placeholder=" " />
                  <label htmlFor="email" className="absolute left-1 top-2 text-gray-500 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-electric-blue transition-all peer-valid:text-xs peer-valid:-top-4">Email</label>
                </div>
              </div>
              
              <div className="relative group mt-4">
                <textarea id="message" required rows={4} className="w-full bg-transparent border-b-2 border-white/10 py-2 px-1 text-white focus:outline-none focus:border-electric-blue transition-colors peer resize-none" placeholder=" "></textarea>
                <label htmlFor="message" className="absolute left-1 top-2 text-gray-500 cursor-text peer-focus:text-xs peer-focus:-top-4 peer-focus:text-electric-blue transition-all peer-valid:text-xs peer-valid:-top-4">Message</label>
              </div>

              <button type="submit" className="mt-4 self-start px-8 py-3 bg-electric-blue text-[#0a0e27] font-semibold rounded-lg flex items-center gap-2 hover:bg-white transition-colors group">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};