import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroPage } from './components/IntroPage';
import { NetworkCanvas } from './components/NetworkCanvas';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Certificates } from './components/Certificates';
import { Achievements } from './components/Achievements';

const sections = [
  { key: 'navbar', Component: Navbar },
  { key: 'intro', Component: IntroPage },
  { key: 'achievements', Component: Achievements },
  { key: 'about', Component: About },
  { key: 'skills', Component: Skills },
  { key: 'projects', Component: Projects },
  { key: 'certificates', Component: Certificates },
  { key: 'contact', Component: Contact },
];

function App() {
  const [portfolioUnlocked, setPortfolioUnlocked] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0a0e27] text-white font-inter selection:bg-electric-blue selection:text-[#0a0e27]">
      {!portfolioUnlocked ? (
        <main>
          <Hero onUnlock={() => setPortfolioUnlocked(true)} />
        </main>
      ) : (
        <>
          <div className="absolute inset-0 z-0">
            <NetworkCanvas />
          </div>

          <div className="relative z-10">
            {sections.map(({ key, Component }, index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              >
                <Component />
              </motion.div>
            ))}

            <motion.footer
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sections.length * 0.15, ease: 'easeOut' }}
              className="py-8 border-t border-white/10 text-center text-sm font-mono text-gray-500 bg-[#070a1f]"
            >
              <p>© {new Date().getFullYear()} Nikhil Kuppireddy. All rights reserved.</p>
            </motion.footer>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
