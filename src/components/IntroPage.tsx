import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Download } from 'lucide-react';
import { NetworkCanvas } from './NetworkCanvas';

// Person silhouette SVG for placeholder
const PersonSilhouette: React.FC = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <rect width="200" height="200" fill="#0d1230" />
    {/* Head */}
    <circle cx="100" cy="72" r="32" fill="#1a2150" stroke="#00d9ff" strokeWidth="1.5" opacity="0.7" />
    {/* Shoulders / body */}
    <path d="M40,200 Q40,135 100,135 Q160,135 160,200 Z" fill="#1a2150" stroke="#00d9ff" strokeWidth="1.5" opacity="0.7" />
  </svg>
);

export const IntroPage: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Canvas */}
      <div className="absolute inset-0 z-0">
        <NetworkCanvas />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-12\">

        {/* LEFT — Name, description, buttons */}
        <div className="w-full md:w-1/2 flex flex-col space-y-6">
          {/* Badge */}
          <div className="inline-block">
            <span className="px-3 py-1 rounded-full border border-electric-blue/30 bg-electric-blue/10 text-electric-blue text-sm font-mono backdrop-blur-sm">
              AI & ML Engineer
            </span>
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-poppins font-bold leading-tight">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-neon-purple">
              Nikhil
            </span>
            <span className="block text-white">Kuppireddy</span>
          </h1>

          {/* Description */}
          <div className="text-gray-300 text-lg max-w-lg space-y-1">
            <p>Aspiring AI & ML Engineer</p>
            <p>Currently pursuing CSM in Sri Venkateswara College of Engineering, Tirupati</p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="group relative px-6 py-3 bg-electric-blue text-[#0a0e27] font-semibold rounded-lg overflow-hidden transition-transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span className="relative z-10">Get in Touch</span>
              <Mail size={18} className="relative z-10" />
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            </a>

            <a
              href="#"
              className="group px-6 py-3 bg-transparent border border-neon-purple text-white font-semibold rounded-lg hover:bg-neon-purple/10 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>Download CV</span>
              <Download size={18} className="group-hover:translate-y-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* RIGHT — Profile photo placeholder */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center mt-12 md:mt-0">
          <div className="relative" style={{ width: 340, height: 340 }}>
            {/* Rotating gradient ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: -6,
                borderRadius: '50%',
                background: 'conic-gradient(from 0deg, #7c3aed, #00d9ff, #7c3aed)',
                zIndex: 0,
              }}
            />
            {/* Solid backing to mask ring outside circle */}
            <div style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: '#0d1230',
              zIndex: 1,
            }} />

            {/* Image container */}
            <div style={{
              position: 'absolute',
              inset: 4,
              borderRadius: '50%',
              overflow: 'hidden',
              zIndex: 2,
              width: 'calc(100% - 8px)',
              height: 'calc(100% - 8px)',
            }}>
                {/* Actual photo — served from public/ */}
                {/** Track load state so fallback only shows on error **/}
                {
                  // imageLoad state determines whether the image succeeded
                }
                <ImageWithFallback src="/534.png" alt="Kuppireddy Nikhil" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

  // Small helper component to show fallback silhouette only when image fails
  const ImageWithFallback: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
    const [ok, setOk] = useState(true);

    return (
      <>
        <img
          src={src}
          alt={alt}
          onLoad={() => setOk(true)}
          onError={() => setOk(false)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: ok ? 'block' : 'none' }}
        />
        {!ok && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <PersonSilhouette />
          </div>
        )}
      </>
    );
  };
