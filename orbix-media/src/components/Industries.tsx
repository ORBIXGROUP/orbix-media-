/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HeartPulse, Home, Utensils, Building, GraduationCap, Cloud, Cpu,
  ShieldAlert, ShoppingBag, Shirt, Sparkles, Dumbbell, Coins, Scale,
  Factory, Laptop, Store, UserCheck, Clapperboard, ChevronDown, ChevronUp
} from 'lucide-react';
import { industriesData } from '../data';

// Map icons dynamically
const iconMap: Record<string, React.ComponentType<any>> = {
  HeartPulse, Home, Utensils, Building, GraduationCap, Cloud, Cpu,
  ShieldAlert, ShoppingBag, Shirt, Sparkles, Dumbbell, Coins, Scale,
  Factory, Laptop, Store, UserCheck, Clapperboard
};

export default function Industries() {
  const [isExpanded, setIsExpanded] = useState(false);

  // Show first 8 initially, show all if expanded
  const visibleIndustries = isExpanded ? industriesData : industriesData.slice(0, 8);

  return (
    <section className="py-24 bg-white text-black relative border-b-2 border-black" id="industries">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-1/3 w-[1px] h-full bg-black/5 pointer-events-none" />
      <div className="absolute top-0 right-1/3 w-[1px] h-full bg-black/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-gray-500 text-[10px] font-mono font-bold tracking-[0.25em] uppercase mb-4"
          >
            NICHE MARKET RELEVANCE
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-black uppercase text-black tracking-tight mb-5"
          >
            Tailored Strategies for High-Growth Sectors
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-700 text-sm sm:text-base leading-relaxed max-w-xl mx-auto font-medium"
          >
            We don't believe in one-size-fits-all marketing. Our team understands the specific conversion drivers, regulatory landscapes, and growth playbooks across 19 major industries.
          </motion.p>
        </div>

        {/* Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          id="industries-grid"
        >
          <AnimatePresence mode="popLayout">
            {visibleIndustries.map((ind) => {
              const Icon = iconMap[ind.icon] || Sparkles;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={ind.id}
                  className="bg-white border-2 border-black p-6 flex flex-col gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-brand-green group transition-all duration-200 relative"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-black border border-black flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-black uppercase tracking-tight text-black group-hover:text-black transition-colors text-base">
                      {ind.title}
                    </h3>
                  </div>

                  <p className="text-xs text-gray-700 group-hover:text-black transition-colors leading-relaxed font-medium">
                    {ind.description}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Show More / Show Less Toggle Button */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-6 py-3 bg-black text-white text-[11px] font-bold uppercase tracking-widest hover:bg-brand-green hover:text-black transition-all border border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none duration-200 flex items-center gap-2 cursor-pointer active:scale-95"
            id="toggle-industries-btn"
          >
            {isExpanded ? (
              <>
                <span>View Fewer Industries</span>
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>Explore All 19 Industries</span>
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
