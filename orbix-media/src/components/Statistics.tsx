/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Briefcase, Smile, Heart, Globe } from 'lucide-react';
import { statisticsData } from '../data';

// Helper to resolve icon from string
const iconMap: Record<string, React.ComponentType<any>> = {
  Briefcase,
  Smile,
  Heart,
  Globe,
};

function Counter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export default function Statistics() {
  return (
    <section className="py-24 bg-white text-black relative border-b-2 border-black" id="statistics">
      {/* Decorative background stripes */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-black/5 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-black/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-gray-500 text-[10px] font-mono font-bold tracking-[0.25em] uppercase mb-3"
          >
            OUR IMPACT BY THE NUMBERS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-black uppercase text-black tracking-tight"
          >
            Proven Track Record of Scaling Digital Dominance
          </motion.h2>
        </div>

        {/* Grid of Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statisticsData.map((stat, idx) => {
            const Icon = iconMap[stat.icon] || Globe;
            return (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                key={stat.id}
                className="bg-white border-2 border-black p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-brand-green group transition-all duration-200 relative overflow-hidden"
              >
                <div>
                  {/* Brutalist Icon Box */}
                  <div className="w-12 h-12 bg-black border border-black flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all mb-6">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Number & Suffix */}
                  <div className="text-4xl sm:text-5xl font-display font-black text-black tracking-tighter flex items-baseline gap-0.5 uppercase">
                    <Counter value={stat.value} />
                    <span className="text-black font-sans">{stat.suffix}</span>
                  </div>

                  {/* Label */}
                  <h3 className="text-base font-display font-black uppercase tracking-tight text-black mt-3">
                    {stat.label}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-700 leading-relaxed mt-4 group-hover:text-black transition-colors font-medium">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
