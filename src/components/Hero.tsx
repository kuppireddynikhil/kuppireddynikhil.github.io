import React, { useRef, useState, useCallback } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion, AnimatePresence } from 'framer-motion';
import { NetworkCanvas } from './NetworkCanvas';

interface HeroProps {
  onUnlock: () => void;
}

// AI & ML Illustration inside laptop screen
const AIIllustration: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 616 356" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', ...style }}>
    <defs>
      <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#050814" stopOpacity="0" />
      </radialGradient>
      <filter id="textGlow">
        <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="nodeGlow">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Background */}
    <rect width="616" height="356" fill="#050814" />
    <ellipse cx="308" cy="178" rx="200" ry="150" fill="url(#bgGlow)" />

    {/* Neural network connections */}
    {[
      [60, 60, 130, 100], [60, 60, 80, 140], [130, 100, 80, 140],
      [130, 100, 200, 80], [80, 140, 200, 80], [80, 140, 160, 200],
      [200, 80, 280, 110], [160, 200, 280, 110], [160, 200, 220, 260],
      [280, 110, 360, 80],
    ].map(([x1, y1, x2, y2], i) => (
      <motion.line key={i}
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="#7c3aed" strokeWidth="1"
        animate={{ opacity: [0.2, 0.7, 0.2] }}
        transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
      />
    ))}

    {/* Neural network nodes */}
    {[
      [60, 60], [130, 100], [80, 140], [200, 80], [160, 200],
      [280, 110], [360, 80], [240, 180], [310, 220], [370, 160],
    ].map(([cx, cy], i) => (
      <motion.circle key={i}
        cx={cx} cy={cy} r={6 + (i % 3) * 2}
        fill="#00d9ff" opacity={0.8}
        filter="url(#nodeGlow)"
        animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
      />
    ))}

    {/* Student at desk — right-center */}
    {/* Desk */}
    <rect x="390" y="220" width="180" height="10" rx="2" fill="#0d1230" stroke="#1a1f3c" strokeWidth="1" />
    {/* Small laptop on desk */}
    <rect x="440" y="200" width="50" height="22" rx="2" fill="#0d1230" stroke="#00d9ff" strokeWidth="1" />
    <rect x="443" y="202" width="44" height="16" rx="1" fill="#050814" />
    <text x="465" y="214" fill="#10b981" fontFamily="Space Mono" fontSize="6" textAnchor="middle">AI</text>
    {/* Body */}
    <rect x="455" y="175" width="28" height="30" rx="6" fill="#1a1f3c" stroke="#00d9ff" strokeWidth="1" />
    {/* Head */}
    <circle cx="469" cy="165" r="14" fill="#1a1f3c" stroke="#00d9ff" strokeWidth="1.5" />
    {/* Desk legs */}
    <rect x="395" y="228" width="4" height="25" fill="#0d1230" />
    <rect x="565" y="228" width="4" height="25" fill="#0d1230" />

    {/* Floating icons */}
    {/* Brain — top left */}
    <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0, ease: "easeInOut" }}>
      <text x="30" y="260" fill="#10b981" fontFamily="Space Mono" fontSize="22">🧠</text>
    </motion.g>

    {/* Code brackets — top right */}
    <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}>
      <text x="540" y="60" fill="#00d9ff" fontFamily="Space Mono" fontSize="18" filter="url(#textGlow)">{'< />'}</text>
    </motion.g>

    {/* Graduation cap — bottom left */}
    <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 1, ease: "easeInOut" }}>
      <text x="28" y="320" fill="#7c3aed" fontFamily="Space Mono" fontSize="22">🎓</text>
    </motion.g>

    {/* Chart bars — bottom right */}
    <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 1.5, ease: "easeInOut" }}>
      <rect x="550" y="285" width="10" height="20" rx="2" fill="#10b981" />
      <rect x="563" y="275" width="10" height="30" rx="2" fill="#10b981" />
      <rect x="576" y="265" width="10" height="40" rx="2" fill="#10b981" />
    </motion.g>

    {/* Drifting particles */}
    {Array.from({ length: 12 }).map((_, i) => (
      <motion.circle key={`p${i}`}
        cx={40 + (i * 51) % 536}
        cy={280 - (i * 23) % 200}
        r={2}
        fill="#00d9ff"
        animate={{ y: [0, -30, 0], opacity: [0, 0.6, 0] }}
        transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.4 }}
      />
    ))}

    {/* Bottom label */}
    <text x="308" y="342" fill="#00d9ff" fontFamily="Space Mono" fontSize="13"
      textAnchor="middle" filter="url(#textGlow)">
      AI &amp; ML Engineer
    </text>
  </svg>
);

// Full laptop SVG
const LaptopSVG: React.FC<{ screenRef?: React.RefObject<SVGRectElement | null> }> = ({ screenRef }) => (
  <svg viewBox="0 0 800 580" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
    <defs>
      <filter id="laptopGlow">
        <feDropShadow dx="0" dy="0" stdDeviation="15" floodColor="#7c3aed" floodOpacity="0.4" />
      </filter>
      <filter id="hingeGlow">
        <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g transform="skewY(-1)" filter="url(#laptopGlow)">
      {/* Laptop frame */}
      <rect x="80" y="40" width="640" height="380" rx="12" fill="#0d1230" stroke="#1a1f3c" strokeWidth="3" />
      {/* Screen area */}
      <rect ref={screenRef} x="92" y="52" width="616" height="356" fill="#050814" />
      {/* AI/ML Illustration inside screen */}
      <foreignObject x="92" y="52" width="616" height="356">
        <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
          <AIIllustration />
        </div>
      </foreignObject>
      {/* Bottom base */}
      <path d="M30,420 L770,420 L800,470 L0,470 Z" fill="#0d1230" />
      <path d="M0,470 L800,470 L775,490 L25,490 Z" fill="#080c24" />
      {/* Trackpad */}
      <rect x="340" y="433" width="120" height="28" rx="4" fill="#11152c" stroke="#1a1f3c" strokeWidth="1" />
      {/* Keyboard rows */}
      {[440, 455, 468, 480].map((rowY, ri) => (
        Array.from({ length: 14 }).map((_, ki) => (
          <rect key={`k${ri}-${ki}`} x={95 + ki * 46} y={rowY} width={38} height={8} rx={2} fill="#141836" />
        ))
      ))}
      {/* Hinge glow line */}
      <path d="M80,420 L720,420" stroke="#00d9ff" strokeWidth="1.5" filter="url(#hingeGlow)" />
    </g>
  </svg>
);

export const Hero: React.FC<HeroProps> = ({ onUnlock }) => {
  const laptopRef = useRef<HTMLDivElement>(null);
  const [animating, setAnimating] = useState(false);
  const [overlayRect, setOverlayRect] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const [hideHero, setHideHero] = useState(false);

  const handleKnowMore = useCallback(() => {
    if (!laptopRef.current) return;
    const rect = laptopRef.current.getBoundingClientRect();
    // Estimate the screen area inside the laptop (roughly 77% of laptop width/height, offset by bezel)
    const screenLeft = rect.left + rect.width * 0.115;
    const screenTop = rect.top + rect.height * 0.069;
    const screenWidth = rect.width * 0.77;
    const screenHeight = rect.height * 0.614;

    setOverlayRect({ top: screenTop, left: screenLeft, width: screenWidth, height: screenHeight });
    setAnimating(true);

    // After expansion, fade hero then unlock
    setTimeout(() => setHideHero(true), 800);
    setTimeout(() => onUnlock(), 1100);
  }, [onUnlock]);

  return (
    <>
      {/* Expansion overlay */}
      <AnimatePresence>
        {animating && overlayRect && (
          <motion.div
            style={{
              position: 'fixed',
              zIndex: 9999,
              top: overlayRect.top,
              left: overlayRect.left,
              width: overlayRect.width,
              height: overlayRect.height,
              background: '#050814',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            animate={{ top: 0, left: 0, width: '100vw', height: '100vh' }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              animate={{ scale: 1.2 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
            >
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AIIllustration />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main landing */}
      <motion.section
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        animate={hideHero ? { opacity: 0 } : { opacity: 1 }}
        transition={hideHero ? { duration: 0.3 } : { duration: 0 }}
      >
        {/* Background Canvas */}
        <div className="absolute inset-0 z-0">
          <NetworkCanvas />
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-8\">

          {/* LEFT — Text */}
          <div className="w-full md:w-1/2 flex flex-col space-y-6">
            <div className="inline-block">
              <span className="px-3 py-1 rounded-full border border-electric-blue/30 bg-electric-blue/10 text-electric-blue text-sm font-mono backdrop-blur-sm">
                AI & ML Engineer
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-poppins font-bold leading-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-neon-purple">
                Nikhil
              </span>
              <span className="block text-white">Kuppireddy</span>
            </h1>

            <div className="h-16 text-xl md:text-2xl font-mono text-gray-300">
              <TypeAnimation
                sequence={[
                  'Neural Networks in Motion', 2000,
                  'Building Intelligent Systems', 2000,
                  'Data-Driven Solutions', 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>

            <p className="text-gray-400 max-w-lg text-lg">
              Transforming complex data into actionable intelligence. Specializing in deep learning, computer vision, and scalable ML architectures.
            </p>

            {/* Know More Button */}
            <div className="pt-4">
              <motion.button
                onClick={handleKnowMore}
                disabled={animating}
                style={{
                  background: 'transparent',
                  border: '2px solid #00d9ff',
                  color: '#00d9ff',
                  fontFamily: '"Space Mono", monospace',
                  padding: '12px 28px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '15px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
                animate={{
                  boxShadow: [
                    '0 0 8px rgba(0,217,255,0.3)',
                    '0 0 20px rgba(0,217,255,0.7)',
                    '0 0 8px rgba(0,217,255,0.3)',
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{
                  backgroundColor: '#00d9ff',
                  color: '#0a0e27',
                  scale: 1.05,
                }}
              >
                Dive Depth
                <motion.span
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  →
                </motion.span>
              </motion.button>
            </div>
          </div>

          {/* RIGHT — Laptop */}
          <div ref={laptopRef} className="w-full md:w-1/2 mt-12 md:mt-0 relative">
            <div className="relative w-full aspect-[4/3] max-w-lg mx-auto">
              {/* Purple glow orb */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-neon-purple/20 rounded-full blur-[100px] pointer-events-none" />
              <LaptopSVG />
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
};
