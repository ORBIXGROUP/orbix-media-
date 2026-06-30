/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  Brain, LineChart, Palette, PiggyBank, Zap, HeartHandshake, Eye, BarChart3, Sparkles
} from 'lucide-react';
import { whyChooseUsData } from '../data';

// Map icons dynamically
const iconMap: Record<string, React.ComponentType<any>> = {
  Brain,
  LineChart,
  Palette,
  PiggyBank,
  Zap,
  HeartHandshake,
  Eye,
  BarChart3,
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white text-black relative border-b-2 border-black" id="about">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-black/5 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-black/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="text-gray-500 text-[10px] font-mono font-bold tracking-[0.25em] uppercase mb-4"
            >
              THE ORBIX ADVANTAGE
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase text-black tracking-tight"
            >
              Why Disruptive Brands Choose ORBIX Media
            </motion.h2>
          </div>
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-gray-700 text-sm sm:text-base leading-relaxed font-medium"
            >
              We merge cutting-edge AI software agents with decades of creative storytelling expertise to construct client acquisition architectures that actually move the needle on your cash balances.
            </motion.p>
          </div>
        </div>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUsData.map((feature, idx) => {
            const Icon = iconMap[feature.icon] || Sparkles;
            return (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                key={feature.id}
                className="bg-white border-2 border-black p-6 flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-brand-green group transition-all duration-200 relative"
              >
                <div>
                  {/* Brutalist Icon Wrapper */}
                  <div className="w-12 h-12 bg-black border border-black flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all mb-6">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-display font-black uppercase tracking-tight text-black group-hover:text-black transition-colors mb-3">
                    {feature.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-700 leading-relaxed group-hover:text-black transition-colors mt-2 font-medium">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
