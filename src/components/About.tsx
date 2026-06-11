import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="w-screen py-20 relative z-10 bg-[#0a0e27]">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-7xl" ref={ref}>
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-poppins font-bold mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-green">About Me</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 w-24 bg-gradient-to-r from-neon-purple to-neon-green mx-auto rounded-full origin-left"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="card-border p-6 md:p-10 bg-[#11152c] border border-white/10 rounded-3xl"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-electric-blue mb-6 md:mb-8 block">
            Education
          </span>

          <div className="space-y-8">
            <div>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-1">
                <h4 className="text-2xl font-bold text-white">
                  B.Tech in Computer Science Engineering
                </h4>
                <span className="text-sm font-semibold text-neon-purple">3rd Year</span>
              </div>

              <p className="text-gray-400 font-medium mb-2">
                Sri Venkateswara College of Engineering, Tirupathi, India
              </p>
              <p className="text-gray-400 font-medium mb-4">
                Specialization: Artificial Intelligence & Machine Learning
              </p>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Sem 1 CGPA
                  </p>
                  <p className="text-lg md:text-xl font-bold text-white">8.7 / 10.0</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Sem 2 CGPA
                  </p>
                  <p className="text-lg md:text-xl font-bold text-white">8.86 / 10.0</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Sem 3 CGPA
                  </p>
                  <p className="text-lg md:text-xl font-bold text-white">8.77 / 10.0</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Expected Graduation
                  </p>
                  <p className="text-lg md:text-xl font-bold text-white">May 2028</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};