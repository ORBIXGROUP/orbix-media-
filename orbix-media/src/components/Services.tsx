/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Share2, Instagram, Facebook, Linkedin, Youtube, Target, Search,
  TrendingUp, MapPin, Layout, Code2, Sparkles, Award, Palette,
  PenTool, Video, Activity, Cpu, Compass, Mail, MessageSquare,
  Users, Gauge, ArrowUpRight
} from 'lucide-react';
import { servicesData } from '../data';

// Map icons dynamically
const iconMap: Record<string, React.ComponentType<any>> = {
  Share2, Instagram, Facebook, Linkedin, Youtube, Target, Search,
  TrendingUp, MapPin, Layout, Code2, Sparkles, Award, Palette,
  PenTool, Video, Activity, Cpu, Compass, Mail, MessageSquare,
  Users, Gauge
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Marketing', 'Web & Tech', 'Creative & Brand', 'Strategy & AI'];

  const filteredServices = servicesData.filter((service) => {
    if (activeCategory === 'All') return true;
    return service.category === activeCategory;
  });

  return (
    <section className="py-24 bg-white text-black relative border-b-2 border-black" id="services">
      {/* Decorative vertical grid lines */}
      <div className="absolute top-0 left-1/12 w-[1px] h-full bg-black/5 pointer-events-none" />
      <div className="absolute top-0 right-1/12 w-[1px] h-full bg-black/5 pointer-events-none" />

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
            OUR DOMAINS OF EXPERTISE
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase text-black tracking-tight mb-6"
          >
            Full-Spectrum Digital Services Empowered by Intelligence
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-700 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium"
          >
            Explore our extensive list of marketing, design, and development solutions. Filter by category to discover
            how we can accelerate your client acquisition.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16 max-w-4xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 border-2 border-black text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer ${
                activeCategory === category
                  ? 'text-black bg-brand-green shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-x-[-1px] translate-y-[-1px]'
                  : 'text-black bg-white hover:bg-gray-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Services Grid with Layout Animations */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          id="services-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const Icon = iconMap[service.icon] || Sparkles;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  key={service.id}
                  className="bg-white border-2 border-black p-6 flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-brand-green group transition-all duration-200 relative overflow-hidden"
                >
                  <div>
                    {/* Header: Icon and Category Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 bg-black border border-black flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-black bg-white border border-black px-2.5 py-1">
                        {service.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-display font-black uppercase tracking-tight text-black group-hover:text-black transition-colors mb-3">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-gray-700 leading-relaxed group-hover:text-black transition-colors font-medium">
                      {service.description}
                    </p>
                  </div>

                  {/* Explore Link */}
                  <div className="mt-6 pt-4 border-t border-black/30 flex items-center justify-between">
                    <span className="text-[10px] text-gray-500 group-hover:text-black transition-colors font-mono font-bold uppercase tracking-wider">
                      Explore Service
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
