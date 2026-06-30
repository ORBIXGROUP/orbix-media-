/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, TrendingUp, BarChart3, Users } from 'lucide-react';

export default function Hero() {
  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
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
    <section
      id="home"
      className="relative min-h-screen pt-36 pb-20 flex items-center justify-center overflow-hidden bg-white text-black border-b-2 border-black"
    >
      {/* Neo-brutalist Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-70 pointer-events-none" />

      {/* Geometric Decorative Solid Shapes */}
      <div className="absolute top-24 right-12 w-16 h-16 bg-brand-green/10 border border-black/20 -rotate-12 pointer-events-none hidden md:block" />
      <div className="absolute bottom-16 left-12 w-24 h-24 rounded-full bg-brand-green/5 border border-black/10 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 w-full">
        {/* Left Side: Copywriting & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 bg-brand-green border-2 border-black px-4 py-1.5 w-fit mb-6 text-black text-[10px] font-bold uppercase tracking-widest shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Gen AI Marketing Agency</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-black leading-[0.95] mb-6 uppercase"
          >
            Grow Your Business With{' '}
            <span className="bg-brand-green text-black px-2 inline-block border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rotate-[-1deg] text-glow-green">
              AI-Powered
            </span>{' '}
            Digital Marketing
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-gray-700 text-sm sm:text-base leading-relaxed max-w-xl mb-10 font-medium"
          >
            We help businesses generate leads, increase revenue, build memorable brands, and scale faster using
            AI-powered marketing, branding, SEO, paid advertising, automation, and web development.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <a
              href="#contact"
              onClick={(e) => handleScrollClick(e, '#contact')}
              className="px-8 py-4 bg-black text-white font-bold uppercase text-xs tracking-widest border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none hover:bg-brand-green hover:text-black transition-all group duration-200 flex items-center gap-2 justify-center"
            >
              Contact Us
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              onClick={(e) => handleScrollClick(e, '#services')}
              className="px-8 py-4 bg-white text-black font-bold uppercase text-xs tracking-widest border-2 border-black hover:bg-gray-100 transition-colors flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,0.15)]"
            >
              View Services
            </a>
          </motion.div>
        </div>

        {/* Right Side: Interactive Floating AI Marketing Dashboard */}
        <div className="lg:col-span-6 relative flex items-center justify-center mt-8 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[520px] h-[400px] bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden p-6 flex flex-col gap-6"
            id="hero-dashboard-container"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-black pb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 border border-black" />
                <span className="w-3 h-3 bg-yellow-500 border border-black" />
                <span className="w-3 h-3 bg-brand-green border border-black" />
                <span className="text-[10px] font-mono font-bold text-gray-500 ml-2">orbix_campaign_v2.0</span>
              </div>
              <span className="inline-flex items-center gap-1.5 bg-brand-green border border-black px-2 py-0.5 text-[9px] font-mono text-black uppercase tracking-wider font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                AI Agent Active
              </span>
            </div>

            {/* Main Stats Summary Row */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gray-50 border border-black p-3 flex flex-col shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">ROAS Average</span>
                <span className="text-lg font-black text-black mt-1">8.4x</span>
                <span className="text-[9px] text-brand-green-dark font-bold mt-1">
                  +24% vs last mo
                </span>
              </div>
              <div className="bg-gray-50 border border-black p-3 flex flex-col shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">CTR Efficiency</span>
                <span className="text-lg font-black text-black mt-1">4.82%</span>
                <span className="text-[9px] text-brand-green-dark font-bold mt-1">
                  +1.1% vs benchmark
                </span>
              </div>
              <div className="bg-gray-50 border border-black p-3 flex flex-col shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Cost per Lead</span>
                <span className="text-lg font-black text-black mt-1">$2.40</span>
                <span className="text-[9px] text-brand-green-dark font-bold mt-1">
                  -18% optimized
                </span>
              </div>
            </div>

            {/* Campaign Performance Chart (Interactive looking SVG curve) */}
            <div className="flex-1 bg-gray-50 border border-black p-4 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wide text-black">Revenue Growth Projections</span>
                <span className="text-[10px] text-black font-mono font-bold flex items-center gap-1 bg-brand-green border border-black px-1.5 py-0.5">
                  <BarChart3 className="w-3.5 h-3.5" />
                  +142% Scaling
                </span>
              </div>

              {/* Grid Lines */}
              <div className="absolute inset-x-0 bottom-4 top-10 flex flex-col justify-between opacity-5 pointer-events-none">
                <div className="border-b border-black" />
                <div className="border-b border-black" />
                <div className="border-b border-black" />
              </div>

              {/* SVG Line Chart */}
              <div className="h-28 w-full flex items-end z-10">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
                  {/* Fill Gradient beneath curve */}
                  <defs>
                    <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#BFFF00" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#BFFF00" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Animated Path Area */}
                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.8, delay: 0.5, ease: 'easeInOut' }}
                    d="M 0 95 Q 60 80 120 65 T 240 30 T 360 10 L 400 5 L 400 100 L 0 100 Z"
                    fill="url(#chart-fill)"
                  />
                  
                  {/* Glowing Stroke Curve */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.8, delay: 0.5, ease: 'easeInOut' }}
                    d="M 0 95 Q 60 80 120 65 T 240 30 T 360 10 L 400 5"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Highlight Node */}
                  <motion.circle
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 2.2, type: 'spring' }}
                    cx="400"
                    cy="5"
                    r="6"
                    fill="#BFFF00"
                    stroke="#000000"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              {/* Bottom labels */}
              <div className="flex items-center justify-between text-[8px] text-gray-500 font-mono font-bold mt-2">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
                <span>Week 5</span>
              </div>
            </div>
          </motion.div>

          {/* Floating Card 1: ROAS Boost */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-6 -left-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3.5 z-20"
            id="floating-roas-card"
          >
            <div className="w-10 h-10 bg-brand-green border border-black flex items-center justify-center text-black">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase tracking-widest font-mono font-bold">Conversion Boost</p>
              <h4 className="text-xs font-black text-black mt-0.5 uppercase">ROI Skyrocketed</h4>
            </div>
          </motion.div>

          {/* Floating Card 2: Leads Flow */}
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
            className="absolute -bottom-8 -right-2 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3.5 z-20"
            id="floating-leads-card"
          >
            <div className="w-10 h-10 bg-brand-green border border-black flex items-center justify-center text-black">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase tracking-widest font-mono font-bold">Lead Stream</p>
              <h4 className="text-xs font-black text-black mt-0.5 uppercase">856 Qualified Leads</h4>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
