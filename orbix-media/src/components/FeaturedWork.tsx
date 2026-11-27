/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, Award, CheckCircle2 } from 'lucide-react';
import { featuredProjectsData } from '../data';
import { ProjectItem } from '../types';

export default function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filters = ['All', 'Websites', 'Applications', 'Branding', 'Software', 'Creative Development'];

  const filteredProjects = featuredProjectsData.filter((project) =>
    activeFilter === 'All' || project.filters?.includes(activeFilter)
  );

  return (
    <section className="py-24 bg-white text-black relative border-b-2 border-black" id="work">
      {/* Decorative vertical lines */}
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
            OUR RECENT CASE STUDIES
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase text-black tracking-tight mb-5"
          >
            Digital Assets Crafting Verifiable Success
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-700 text-sm sm:text-base leading-relaxed max-w-xl mx-auto font-medium"
          >
            Explore real-world client success stories where we engineered sleek web layouts, viral social strategies, and high-conversion ad scripts.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12" role="group" aria-label="Filter portfolio projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 border-2 border-black text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer ${
                activeFilter === filter
                  ? 'bg-brand-green text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-x-[-1px] translate-y-[-1px]'
                  : 'bg-white text-black hover:bg-gray-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                key={proj.id}
                className="group relative h-[280px] sm:h-[320px] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden transition-all duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                role="button"
                tabIndex={0}
                aria-label={`Open ${proj.title} project details`}
                aria-haspopup="dialog"
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedProject(proj);
                  }
                }}
                onClick={() => setSelectedProject(proj)}
              >
                {/* Image background with zoom on hover */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={proj.image}
                    alt={`${proj.title} project preview`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${proj.filters?.includes('Software') ? 'object-contain bg-white p-4' : 'object-cover'}`}
                  />
                  {/* Overlay shadow gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300" />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 z-10 p-6 flex flex-col justify-end">
                  {/* Category badge */}
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-black bg-brand-green border border-black px-2.5 py-1 w-fit mb-3">
                    {proj.category}
                  </span>

                  {/* Project Title */}
                  <h3 className="text-xl font-display font-black uppercase tracking-tight text-white group-hover:text-brand-green transition-colors duration-200">
                    {proj.title}
                  </h3>

                  {/* Sliding Hidden Panel */}
                  <div className="h-0 opacity-0 overflow-hidden group-hover:h-auto group-hover:opacity-100 transition-all duration-300 ease-out mt-3">
                    <p className="text-xs text-gray-200 leading-relaxed mb-4">
                      {proj.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tags.slice(0, 2).map((t) => (
                          <span key={t} className="text-[9px] font-mono text-black bg-white px-2 py-0.5 border border-black font-bold">
                            {t}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-green group-hover:underline">
                        <span>View Project</span>
                        <Eye className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study SPEC modal overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            id="portfolio-case-study-modal"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden p-6 md:p-8 flex flex-col md:flex-row gap-8 max-h-[90vh] overflow-y-auto text-black"
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} project details`}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 text-black hover:bg-brand-green p-1.5 bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer z-30"
                id="close-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Media & Highlights */}
              <div className="w-full md:w-[45%] flex flex-col gap-4">
                <div className="h-[220px] overflow-hidden border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${selectedProject.filters?.includes('Software') ? 'object-contain bg-white p-3' : 'object-cover'}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="bg-gray-50 border-2 border-black p-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3">
                  <div className="w-9 h-9 bg-brand-green border border-black flex items-center justify-center text-black">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-mono text-gray-500 uppercase tracking-widest font-bold">Outcome</h4>
                    <p className="text-xs font-black text-black mt-0.5 uppercase">Top-Tier Campaign Winner</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Descriptions & Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl font-display font-black uppercase tracking-tight text-black mt-1 mb-4">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-gray-700 leading-relaxed mb-6 font-medium">
                    {selectedProject.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <h4 className="text-[10px] font-mono font-bold text-black uppercase tracking-widest mb-3">
                    Project Deliverables:
                  </h4>
                  <ul className="flex flex-col gap-2.5 mb-6 text-xs text-gray-700 font-medium">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0" />
                      <span>Custom interactive UI/UX components</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0" />
                      <span>High-converting client acquisition funnels</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0" />
                      <span>Advanced analytics and search SEO configurations</span>
                    </li>
                  </ul>
                </div>

                <div className="flex items-center justify-between border-t border-black/30 pt-5 gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((t) => (
                      <span key={t} className="text-[9px] font-mono text-black bg-gray-50 border border-black px-2 py-0.5 font-bold">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-green hover:text-black transition-all border border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] shrink-0"
                  >
                    Close Case
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
