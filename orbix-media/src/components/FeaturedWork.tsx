/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye } from 'lucide-react';
import { featuredProjectsData } from '../data';
import { ProjectItem } from '../types';
import ProjectCaseStudy from './ProjectCaseStudy';

export default function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() => {
    if (typeof window === 'undefined') return null;
    const projectId = new URLSearchParams(window.location.search).get('project');
    return featuredProjectsData.find((project) => project.id === projectId) ?? null;
  });

  const filters = ['All', 'Websites', 'Applications', 'Branding', 'Software', 'Creative Development'];

  const filteredProjects = featuredProjectsData.filter((project) =>
    activeFilter === 'All' || project.filters?.includes(activeFilter)
  );

  useEffect(() => {
    const syncProjectFromUrl = () => {
      const projectId = new URLSearchParams(window.location.search).get('project');
      setSelectedProject(featuredProjectsData.find((project) => project.id === projectId) ?? null);
    };

    window.addEventListener('popstate', syncProjectFromUrl);
    return () => window.removeEventListener('popstate', syncProjectFromUrl);
  }, []);

  const navigateProject = (project: ProjectItem) => {
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.id);
    window.history.pushState({ orbixProject: true }, '', url);
    setSelectedProject(project);
  };

  const closeProject = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.replaceState({}, '', url);
    setSelectedProject(null);
  };

  const selectedIndex = selectedProject
    ? featuredProjectsData.findIndex((project) => project.id === selectedProject.id)
    : -1;
  const previousProject = featuredProjectsData[(selectedIndex - 1 + featuredProjectsData.length) % featuredProjectsData.length];
  const nextProject = featuredProjectsData[(selectedIndex + 1) % featuredProjectsData.length];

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
                className="group relative h-[230px] sm:h-[270px] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden transition-all duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                role="button"
                tabIndex={0}
                aria-label={`Open ${proj.title} project details`}
                aria-haspopup="dialog"
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    navigateProject(proj);
                  }
                }}
                onClick={() => navigateProject(proj)}
              >
                {/* Image background with zoom on hover */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={proj.image}
                    alt={`${proj.title} project preview`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${proj.filters?.includes('Software') ? 'object-contain bg-[#faf8f3] p-3 sm:p-4' : 'object-cover'}`}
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

      {selectedProject && (
        <ProjectCaseStudy
          project={selectedProject}
          previousProject={previousProject}
          nextProject={nextProject}
          onClose={closeProject}
          onNavigate={navigateProject}
        />
      )}
    </section>
  );
}
