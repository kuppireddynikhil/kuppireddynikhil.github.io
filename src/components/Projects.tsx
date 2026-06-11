import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, ExternalLink, Activity, Network, BarChart3 } from 'lucide-react';

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group relative bg-[#11152c] rounded-2xl overflow-hidden border border-white/10 hover:border-electric-blue/50 transition-all duration-500 hover:-translate-y-2 hover:box-glow-blue flex flex-col h-full"
    >
      {/* Top Visual Area */}
      <div className="h-48 bg-[#0a0e27] relative overflow-hidden flex items-center justify-center border-b border-white/5">
        {/* Abstract visualization based on project type */}
        <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-electric-blue/20 via-[#0a0e27] to-[#0a0e27]"></div>
        </div>
        
        <div className="relative z-10 text-electric-blue/80 group-hover:text-electric-blue group-hover:scale-110 transition-all duration-500">
          {project.visualIcon}
        </div>

        {/* Floating Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-neon-purple/20 border border-neon-purple/50 text-neon-purple text-xs font-mono rounded-full backdrop-blur-sm animate-pulse">
          {project.badge}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-2xl font-poppins font-bold mb-2 text-white group-hover:text-electric-blue transition-colors">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-6 flex-1">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech: string, i: number) => (
            <span key={i} className="text-xs font-mono text-gray-500 bg-white/5 px-2 py-1 rounded">
              {tech}
            </span>
          ))}
        </div>

        {/* Links slide in on hover (desktop) or always visible (mobile) */}
        <div className="flex gap-4 pt-4 border-t border-white/10 overflow-hidden">
          <a href={project.serviceLetter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-electric-blue transition-colors transform translate-y-0 lg:translate-y-10 lg:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300">
            <ExternalLink size={16} /> View Service Letter
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "MERN Stack Development",
      description: "Completed MERN stack development at BodhaSoft Private Limited, including full training and hands-on development provided by BodhaSoft only.",
      tech: ["MongoDB", "Express", "React", "Node.js"],
      badge: "BodhaSoft Training",
      serviceLetter: "https://drive.google.com/file/d/1203LlOILbj1v_HLaaJDZXSV2RNK6-HhZ/view?usp=sharing",
      visualIcon: <Network size={80} strokeWidth={1} />
    }
  ];

  return (
    <section id="projects" className="w-screen py-20 relative z-10 bg-[#0a0e27]">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-7xl">
        <div className="mb-16 text-center" ref={ref}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-poppins font-bold mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-green">Projects</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 w-24 bg-gradient-to-r from-neon-purple to-neon-green mx-auto rounded-full origin-left"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};