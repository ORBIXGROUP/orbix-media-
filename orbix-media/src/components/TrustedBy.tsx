/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Cpu, ShieldCheck, Globe, Eclipse, Briefcase, Activity, Hexagon, Component } from 'lucide-react';

export default function TrustedBy() {
  const logos = [
    { name: 'VERTEX LABS', icon: Cpu },
    { name: 'PRIME ANALYTICS', icon: Eclipse },
    { name: 'NOVUS CORP', icon: Hexagon },
    { name: 'ZENITH SYSTEMS', icon: Component },
    { name: 'ECHO COMMERCE', icon: Globe },
    { name: 'QUANTUM GROUP', icon: ShieldCheck },
    { name: 'APEX HEALTH', icon: Activity },
    { name: 'SOLAS PARTNERS', icon: Briefcase },
  ];

  // Duplicate list to create seamless infinite scroll marquee
  const marqueeLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <section className="py-10 bg-gray-50 border-b-2 border-black overflow-hidden relative" id="trusted-by">
      <div className="max-w-7xl mx-auto px-6 mb-4">
        <p className="text-center text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500 font-bold">
          Powering Growth for Leading Startups, Local Leaders, & Global Brands
        </p>
      </div>

      {/* Scrolling Marquee container */}
      <div className="relative w-full flex overflow-x-hidden group">
        {/* Left and Right Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

        {/* Marquee Track */}
        <div className="flex gap-16 items-center py-2 animate-marquee whitespace-nowrap min-w-full">
          {marqueeLogos.map((logo, idx) => {
            const IconComponent = logo.icon;
            return (
              <div
                key={`${logo.name}-${idx}`}
                className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-all duration-300 cursor-pointer select-none"
              >
                <IconComponent className="w-4 h-4 text-black" />
                <span className="font-display font-black tracking-tight text-xs text-black uppercase">
                  {logo.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
