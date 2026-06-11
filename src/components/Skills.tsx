import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Database, Brain, Cpu, Code } from 'lucide-react';

const SkillCard = ({ title, icon, tags, delay, align }: { title: string, icon: React.ReactNode, tags: string[], delay: number, align: 'left' | 'right' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: align === 'left' ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="relative p-[1px] rounded-2xl group overflow-hidden"
    >
      {/* Gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 group-hover:from-electric-blue group-hover:to-neon-purple transition-colors duration-500"></div>
      
      <div className="relative h-full bg-[#0d1230] rounded-2xl p-6 sm:p-8 flex flex-col z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-white/5 rounded-lg text-electric-blue group-hover:text-white group-hover:bg-electric-blue transition-colors duration-300">
            {icon}
          </div>
          <h3 className="text-2xl font-poppins font-semibold group-hover:text-glow-blue transition-all">{title}</h3>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {tags.map((tag, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: delay + 0.3 + (idx * 0.1) }}
              className="px-3 py-1 text-sm font-mono bg-white/5 border border-white/10 rounded-md text-gray-300 hover:text-white hover:border-electric-blue hover:bg-electric-blue/10 transition-colors cursor-default"
              style={{
                animation: `pulse 4s ease-in-out ${idx * 0.2}s infinite alternate`
              }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Cpu size={28} />,
      tags: ["HTML", "React JS", "React Native"],
      align: 'right' as const
    },
    // {
    //   title: "Machine Learning",
    //   icon: <Brain size={28} />,
    //   tags: ["Scikit-Learn", "XGBoost", "LightGBM", "Random Forest", "SVM", "PCA"],
    //   align: 'left' as const
    // },
    {
      title: "Programming",
      icon: <Code size={28} />,
      tags: ["Java", "Python", "SQL", "HTML", "CSS", "JavaScript"],
      align: 'left' as const
    },
  ];

  return (
    <section id="skills" className="w-screen py-20 relative z-10 bg-[#0a0e27]">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-7xl">
        <div className="mb-16 text-center" ref={ref}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-poppins font-bold mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-green">Technical Arsenal</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 w-24 bg-gradient-to-r from-neon-purple to-neon-green mx-auto rounded-full origin-left"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, idx) => (
            <SkillCard 
              key={idx}
              title={category.title}
              icon={category.icon}
              tags={category.tags}
              delay={idx * 0.2}
              align={category.align}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { opacity: 0.8; }
          100% { opacity: 1; }
        }
      `}</style>
    </section>
  );
};