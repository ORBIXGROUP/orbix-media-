/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

// Modular component imports
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Statistics from './components/Statistics';
import Services from './components/Services';
import Industries from './components/Industries';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import FeaturedWork from './components/FeaturedWork';
import Contact from './components/Contact';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Logo from './components/Logo';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  // Handle page loader animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds high-end loader
    return () => clearTimeout(timer);
  }, []);

  // Handle mouse glow effect coordinate tracking (only on non-mobile/touch)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      if (isMobile) return;
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  return (
    <>
      {/* 1. Page Load Animation Layer */}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center gap-6"
            id="page-preloader"
          >
            {/* Spinning vector emblem */}
            <motion.div
              animate={{
                scale: [0.95, 1.05, 0.95],
                rotate: [0, 15, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative"
            >
              <Logo iconSize={120} showText={false} />
              {/* Spinning circular glow border around it */}
              <div className="absolute inset-0 border-2 border-black rounded-full animate-ping opacity-20" />
            </motion.div>

            {/* Title & Slogan */}
            <div className="text-center">
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="font-display text-3xl font-black uppercase tracking-[0.2em] text-black"
              >
                ORBIX
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="font-mono text-[9px] tracking-[0.3em] text-black bg-brand-green px-2 py-0.5 border border-black mt-2 uppercase font-bold shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
              >
                Scale Faster. Market Smarter.
              </motion.p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* 2. Mouse Follow Glow Element (Desktop only) */}
      {!isMobile && !loading && (
        <div
          className="pointer-events-none fixed inset-0 z-30 transition-all duration-300 opacity-20"
          style={{
            background: `radial-gradient(400px at ${mousePosition.x}px ${mousePosition.y}px, rgba(191, 255, 0, 0.25), transparent 80%)`,
          }}
          id="mouse-follow-glow"
        />
      )}

      {/* 3. Main Landing Page Structure */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen bg-white selection:bg-brand-green selection:text-black font-sans text-black"
          id="landing-page-root"
        >
          {/* Sticky Navigation */}
          <Navbar />

          {/* Core sections */}
          <main>
            {/* Hero */}
            <Hero />

            {/* Trusted By logo slider */}
            <TrustedBy />

            {/* Statistics */}
            <Statistics />

            {/* Detailed Services list (23 services!) */}
            <Services />

            {/* Industries served */}
            <Industries />

            {/* Why Choose Us */}
            <WhyChooseUs />

            {/* Process Timeline */}
            <Process />

            {/* Featured Work / Portfolio Grid */}
            <FeaturedWork />

            {/* Contact Us Form with EmailJS */}
            <Contact />

            {/* Final CTA panel */}
            <FinalCTA />
          </main>

          {/* Footer Navigation */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}
