import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Sparkles, Code2, Cpu, Users2, Award } from 'lucide-react';

const achievements = [
  {
    title: 'UI/UX Executive Member',
    subtitle: 'Google Developer Groups on Campus',
    description:
      'Currently designated as a member of Google Developer Groups on Campus in the role of UI/UX Executive Member.',
    icon: <Sparkles size={20} />,
    colorClass: 'from-electric-blue via-[#60bdf2] to-neon-purple',
    glowClass: 'group-hover:shadow-[0_0_30px_rgba(0,217,255,0.55)]',
  },
  {
    title: 'Participant',
    subtitle: 'InnoHacks Hackathon',
    description:
      'Participated in the InnoHacks Hackathon conducted in our college by Google Developer Groups on Campus.',
    icon: <Code2 size={20} />,
    colorClass: 'from-neon-purple via-[#a855f7] to-neon-green',
    glowClass: 'group-hover:shadow-[0_0_30px_rgba(124,58,237,0.55)]',
  },
  {
    title: 'Runner-Up',
    subtitle: 'Code Master Event',
    description:
      'Achieved Runner-Up position in the Code Master event conducted in our college.',
    icon: <Trophy size={20} />,
    colorClass: 'from-neon-green via-[#34d399] to-electric-blue',
    glowClass: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.55)]',
  },
  {
    title: 'AI & ML Workshop',
    subtitle: 'Luna Prep',
    description:
      'Participated in the AI & ML workshop conducted by Luna Prep and learned various AI concepts and technologies.',
    icon: <Cpu size={20} />,
    colorClass: 'from-electric-blue via-[#38bdf8] to-neon-green',
    glowClass: 'group-hover:shadow-[0_0_30px_rgba(0,217,255,0.55)]',
    // Add certificateLink when available to show the certificate button
    certificateLink: '',
  },
  {
    title: 'Hackathon Organizer',
    subtitle: 'Google Developer Groups',
    description:
      'Organized and conducted hackathons in our college under Google Developer Groups initiatives.',
    icon: <Users2 size={20} />,
    colorClass: 'from-neon-purple via-[#c084fc] to-electric-blue',
    glowClass: 'group-hover:shadow-[0_0_30px_rgba(124,58,237,0.55)]',
  },
];

export const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
<section id="achievements" className="relative w-screen py-20 overflow-hidden bg-[#0a0e27]">
<div className="pointer-events-none absolute right-0 bottom-0 h-72 w-full bg-[#0a0e27]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div className="mb-12 text-center" ref={ref}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl md:text-5xl font-poppins font-bold mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-green">Achievements</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 w-24 bg-gradient-to-r from-neon-purple to-neon-green mx-auto rounded-full origin-left mt-4"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-sm text-gray-400 sm:text-base"
          >
            A curated showcase of standout achievements, technical growth, and event impact.
          </motion.p>
        </div>

        <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-10">
          <div className="pointer-events-none absolute inset-x-0 left-12 hidden h-full w-px bg-linear-to-b from-electric-blue/30 via-white/10 to-neon-purple/30 md:block" />

          <div className="space-y-10 md:space-y-12">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group relative md:flex md:items-start md:gap-8"
              >
                <div className="absolute left-0 top-0 h-full w-10">
                  <div className="absolute left-4 top-5 h-full w-px bg-white/10" />
                </div>

                <div className="relative z-10 flex items-center justify-center rounded-full border border-white/10 bg-[#11152c] p-1 shadow-[0_0_40px_rgba(0,0,0,0.16)] transition-transform duration-500 group-hover:scale-110 md:w-16 md:h-16">
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-linear-to-br ${achievement.colorClass} transition duration-500 ${achievement.glowClass}`}
                  >
                    {achievement.icon}
                  </div>
                </div>

                <div className="mt-6 rounded-3xl border border-white/10 bg-[#0f1225]/80 p-6 ring-1 ring-white/5 md:mt-0 md:flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white sm:text-2xl">
                        {achievement.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-gray-400 sm:text-base">
                        {achievement.subtitle}
                      </p>
                    </div>
                    {achievement.certificateLink ? (
                      <a
                        href={achievement.certificateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-electric-blue/20 bg-electric-blue/10 px-4 py-2 text-sm font-semibold text-electric-blue transition duration-300 hover:bg-electric-blue/20"
                      >
                        <Award size={16} />
                        View Certificate
                      </a>
                    ) : null}
                  </div>

                  <p className="mt-4 text-sm leading-7 text-gray-300 sm:text-base">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
