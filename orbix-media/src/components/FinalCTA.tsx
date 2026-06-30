/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap } from 'lucide-react';

export default function FinalCTA() {
  const handleContactScroll = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-24 bg-white text-black relative border-b-2 border-black animate-fadeIn" id="final-cta">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-1/6 w-[1px] h-full bg-black/5 pointer-events-none" />
      <div className="absolute top-0 right-1/6 w-[1px] h-full bg-black/5 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        {/* Rounded Glass Box Wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border-2 border-black p-12 md:p-16 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden flex flex-col items-center"
        >
          {/* Icon Badge */}
          <div className="w-12 h-12 bg-black border border-black flex items-center justify-center text-white mb-8">
            <Zap className="w-6 h-6" />
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase text-black tracking-tight leading-[1] max-w-2xl mb-8">
            Let's Build Something{' '}
            <span className="bg-brand-green text-black px-3.5 py-1 border-2 border-black inline-block transform -rotate-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-mono">
              AMAZING
            </span>{' '}
            Together
          </h2>

          {/* Subheadline */}
          <p className="text-gray-700 text-sm sm:text-base md:text-lg max-w-xl mb-10 leading-relaxed font-medium">
            Ready to grow your business? Contact ORBIX Media today and let's create marketing that delivers measurable, compound results.
          </p>

          {/* Button */}
          <button
            onClick={handleContactScroll}
            className="px-8 py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-green hover:text-black transition-all border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none duration-200 flex items-center gap-2 cursor-pointer"
            id="cta-contact-btn"
          >
            <span>Contact Us Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
