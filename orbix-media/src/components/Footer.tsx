/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <footer className="bg-white text-black border-t-2 border-black pt-20 pb-10 relative overflow-hidden" id="footer">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-1/12 w-[1px] h-full bg-black/5 pointer-events-none" />
      <div className="absolute top-0 right-1/12 w-[1px] h-full bg-black/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-black/20">
          
          {/* Column 1: Brand Hub */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Logo iconSize={36} showText={true} />
            <p className="text-xs text-gray-700 leading-relaxed max-w-sm font-medium">
              ORBIX Media is a premium, full-service digital marketing agency integrating predictive artificial intelligence with world-class creative storytelling to construct durable client acquisition engines.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: 'https://instagram.com/orbixmedia' },
                { icon: Linkedin, href: 'https://linkedin.com/company/orbixmedia' },
                { icon: Twitter, href: 'https://twitter.com/orbixmedia' },
                { icon: Youtube, href: 'https://youtube.com/orbixmedia' }
              ].map((soc, idx) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 border-2 border-black bg-white flex items-center justify-center text-black hover:bg-brand-green shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Core Services */}
          <div className="lg:col-span-2.5 flex flex-col gap-5">
            <h3 className="text-xs font-mono font-bold text-black uppercase tracking-widest">
              Core Services
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs text-gray-700 font-bold uppercase tracking-wider">
              <li><a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-brand-green-dark transition-colors">Social Media Marketing</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-brand-green-dark transition-colors">Paid Ads (Meta & Google)</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-brand-green-dark transition-colors">Search Engine Optimization</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-brand-green-dark transition-colors">Website Design & Dev</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-brand-green-dark transition-colors">AI Automation Solutions</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-brand-green-dark transition-colors">Brand Strategy & Logos</a></li>
            </ul>
          </div>

          {/* Column 3: Key Industries */}
          <div className="lg:col-span-2.5 flex flex-col gap-5">
            <h3 className="text-xs font-mono font-bold text-black uppercase tracking-widest">
              Key Industries
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs text-gray-700 font-bold uppercase tracking-wider">
              <li><a href="#industries" onClick={(e) => handleNavClick(e, '#industries')} className="hover:text-brand-green-dark transition-colors">Healthcare & Wellness</a></li>
              <li><a href="#industries" onClick={(e) => handleNavClick(e, '#industries')} className="hover:text-brand-green-dark transition-colors">Real Estate & Assets</a></li>
              <li><a href="#industries" onClick={(e) => handleNavClick(e, '#industries')} className="hover:text-brand-green-dark transition-colors">SaaS & Software</a></li>
              <li><a href="#industries" onClick={(e) => handleNavClick(e, '#industries')} className="hover:text-brand-green-dark transition-colors">E-Commerce & Retail</a></li>
              <li><a href="#industries" onClick={(e) => handleNavClick(e, '#industries')} className="hover:text-brand-green-dark transition-colors">AI & Deep Tech Startups</a></li>
              <li><a href="#industries" onClick={(e) => handleNavClick(e, '#industries')} className="hover:text-brand-green-dark transition-colors">Content Creators</a></li>
            </ul>
          </div>

          {/* Column 4: Reach Us Info */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <h3 className="text-xs font-mono font-bold text-black uppercase tracking-widest">
              Get In Touch
            </h3>
            <div className="flex flex-col gap-3.5 text-xs text-gray-700 font-bold uppercase tracking-wider">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-black shrink-0 mt-0.5" />
                <a href="mailto:agencydmr854@gmail.com" className="hover:text-brand-green-dark transition-colors font-black text-black">
                  agencydmr854@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-black shrink-0 mt-0.5" />
                <a href="tel:+18005556729" className="hover:text-brand-green-dark transition-colors font-black text-black">
                  +1 (800) 555-6729
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-black shrink-0 mt-0.5" />
                <span className="font-semibold text-gray-600">
                  Dehradun, Uttarakhand,<br />India
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Metadata & Back to top button */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-wider">
            © {new Date().getFullYear()} Orbix Media Inc. All rights reserved. Built with Geometric Balance.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#privacy" className="text-[11px] text-gray-500 hover:text-black transition-colors font-mono font-bold uppercase tracking-wider">Privacy Policy</a>
            <a href="#terms" className="text-[11px] text-gray-500 hover:text-black transition-colors font-mono font-bold uppercase tracking-wider">Terms of Service</a>
            
            {/* Brutalist Back to top */}
            <button
              onClick={handleScrollTop}
              className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center text-black hover:bg-brand-green shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none duration-200 transition-all cursor-pointer"
              title="Back to Top"
              id="footer-back-to-top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
