/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  iconSize?: number;
  showText?: boolean;
}

export default function Logo({ className = '', iconSize = 32, showText = true }: LogoProps) {
  // Map iconSize to a dynamic box size for the geometric balance emblem
  const boxStyle = {
    width: `${iconSize}px`,
    height: `${iconSize}px`,
  };

  const circleSize = Math.max(8, Math.floor(iconSize / 2));
  const circleStyle = {
    width: `${circleSize}px`,
    height: `${circleSize}px`,
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Geometric Balance Emblem: Black Square with a Chartreuse Circle */}
      <div 
        style={boxStyle} 
        className="bg-black flex items-center justify-center border border-black shrink-0 transition-transform duration-300 hover:rotate-90"
      >
        <div 
          style={circleStyle} 
          className="rounded-full bg-brand-green" 
        />
      </div>

      {/* Heavy Uppercase Typography Section */}
      {showText && (
        <div className="flex flex-col justify-center leading-none">
          <span className="font-display text-lg sm:text-xl font-black tracking-tighter text-black uppercase">
            ORBIX<span className="text-brand-green">MEDIA</span>
          </span>
          <span className="font-mono mt-0.5 text-[8px] tracking-widest text-gray-500 uppercase font-bold">
            AI-Powered Scale
          </span>
        </div>
      )}
    </div>
  );
}
