import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const CertificateCard = ({ certificate, index }: { certificate: any, index: number }) => {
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
      <div className="h-40 bg-[#0a0e27] relative overflow-hidden flex items-center justify-center border-b border-white/5">
        <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-electric-blue/20 via-[#0a0e27] to-[#0a0e27]"></div>
        </div>
        
        <div className="relative z-10 text-electric-blue/80 group-hover:text-electric-blue group-hover:scale-110 transition-all duration-500">
          <Award size={80} strokeWidth={1} />
        </div>

        {/* Status Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-neon-purple/20 border border-neon-purple/50 text-neon-purple text-xs font-mono rounded-full backdrop-blur-sm animate-pulse">
          Verified
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-2xl font-poppins font-bold mb-3 text-white group-hover:text-electric-blue transition-colors">{certificate.title}</h3>
        <p className="text-gray-400 text-sm mb-4 flex-1">
          {certificate.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {certificate.topics && (
            Array.isArray(certificate.topics)
              ? certificate.topics
                  .flatMap((topic: string) => topic.split(','))
                  .map((topic: string) => topic.trim())
              : String(certificate.topics).split(',').map((topic: string) => topic.trim())
          )
            .filter(Boolean)
            .map((topic: string, i: number) => (
              <span key={i} className="text-xs font-mono text-gray-500 bg-white/5 px-2 py-1 rounded">
                {topic}
              </span>
            ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 pt-4 border-t border-white/10 overflow-hidden flex-wrap">
          <a href={certificate.certificateLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-electric-blue transition-colors transform translate-y-0 lg:translate-y-10 lg:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300">
            <Award size={16} /> View Certificate
          </a>
          {certificate.verificationLink && (
            <a href={certificate.verificationLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-neon-purple transition-colors transform translate-y-0 lg:translate-y-10 lg:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300 delay-75">
              <ExternalLink size={16} /> Verify
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const Certificates = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certificates = [
  {
    title: "Programming Fundamentals",
    description: "Built a strong foundation in programming and web development at BodhaSoft Private Limited.",
    topics: ["SQL, C, Java, Python, HTML"],
    certificateLink: "https://drive.google.com/file/d/15PhRTxOtZukupfedRjAa1kqVpBNsn9Ss/view?usp=sharing",
},
  {
    title: "Innohack 2025 ",
    description: "participated in innohacks hackathon conducted by Google Developer Groups on campus.",
    topics: ["Acquired knowledge in building professional websites and teamwork."],
    certificateLink: "https://drive.google.com/file/d/15PhRTxOtZukupfedRjAa1kqVpBNsn9Ss/view?usp=sharing",
  },
  {
    title: "Code Master",
    description: "Achieved runner-up in Code Master event held on our department fest.",
    certificateLink: "https://drive.google.com/file/d/15PhRTxOtZukupfedRjAa1kqVpBNsn9Ss/view?usp=sharing",
  },
  {
    title: "AI&ML Workshop",
    description: "Participated in the AI & ML workshop conducted by Luna Prep and learned various AI concepts and technologies.",
    certificateLink: "https://drive.google.com/file/d/15PhRTxOtZukupfedRjAa1kqVpBNsn9Ss/view?usp=sharing",
  },
  ];

  return (
    <section id="certificates" className="w-screen py-20 relative z-10 bg-[#0a0e27]">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-7xl">
        <div className="mb-16 text-center" ref={ref}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-poppins font-bold mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-green">Certificates</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 w-24 bg-gradient-to-r from-neon-purple to-neon-green mx-auto rounded-full origin-left"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((certificate, idx) => (
            <CertificateCard key={idx} certificate={certificate} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
