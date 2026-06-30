/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Search, Workflow, Rocket, Flame, Sparkles } from 'lucide-react';
import { processStepsData } from '../data';

// Map icons dynamically
const iconMap: Record<string, React.ComponentType<any>> = {
  Search,
  Workflow,
  Rocket,
  Flame,
};

export default function Process() {
  return (
    <section className="py-24 bg-white text-black relative border-b-2 border-black" id="process">
      {/* Decorative vertical grid lines */}
      <div className="absolute top-0 left-1/5 w-[1px] h-full bg-black/5 pointer-events-none" />
      <div className="absolute top-0 right-1/5 w-[1px] h-full bg-black/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-gray-500 text-[10px] font-mono font-bold tracking-[0.25em] uppercase mb-4"
          >
            HOW WE SCALE BUSINESSES
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-black uppercase text-black tracking-tight mb-5"
          >
            A Systematic Blueprint for Exponential Growth
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-700 text-sm sm:text-base leading-relaxed max-w-xl mx-auto font-medium"
          >
            We deploy a systematic, iteration-driven, 4-step execution framework designed to ensure your ad spends map directly to profit.
          </motion.p>
        </div>

        {/* Timeline Sequence Container */}
        <div className="relative max-w-4xl mx-auto" id="process-timeline-container">
          {/* Central Connecting Line (Desktop) */}
          <div className="absolute left-[50%] top-8 bottom-8 w-[2px] border-l-2 border-dashed border-black hidden md:block -translate-x-[50%]" />

          {/* Timeline Nodes */}
          <div className="flex flex-col gap-12 md:gap-20">
            {processStepsData.map((step, idx) => {
              const Icon = iconMap[step.icon] || Sparkles;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.stepNumber}
                  className={`flex flex-col md:flex-row items-center md:justify-between relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Indicator Circle (Desktop) */}
                  <div className="absolute left-[50%] -translate-x-[50%] top-[40%] hidden md:flex items-center justify-center z-20">
                    <motion.div
                      whileInView={{ scale: [0.9, 1.1, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center font-mono text-xs font-bold text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    >
                      {step.stepNumber}
                    </motion.div>
                  </div>

                  {/* Step Card Content */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40, y: 15 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full md:w-[45%] bg-white border-2 border-black p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-brand-green group transition-all duration-200 relative"
                  >
                    {/* Step badge for Mobile */}
                    <div className="md:hidden inline-flex items-center justify-center w-8 h-8 border-2 border-black text-black bg-brand-green font-mono text-xs font-bold mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      {step.stepNumber}
                    </div>

                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-12 h-12 bg-black border border-black flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-display font-black uppercase tracking-tight text-black group-hover:text-black transition-colors">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-xs text-gray-700 group-hover:text-black transition-colors leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Spacer for empty column in flex row */}
                  <div className="hidden md:block w-[45%]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
