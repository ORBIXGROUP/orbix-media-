/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { featuredProjectsData } from '../data';
import { ProjectItem } from '../types';
import ProjectCaseStudy from './ProjectCaseStudy';

function ProjectCard({ project, onOpen, stagger = false }: { project: ProjectItem; onOpen: (project: ProjectItem) => void; stagger?: boolean; key?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const isCraftHunt = project.id === 'proj8';
  const isNomadBrand = project.id === 'nomad-brand-concept';
  const previewImage = isNomadBrand ? '/nomad-brand-guidelines.png' : project.image;
  const projectTitle = isCraftHunt ? 'CraftHunt' : isNomadBrand ? 'NOMAD' : project.title;
  const projectLabel = isCraftHunt
    ? 'Mobile Application · Digital Product Design'
    : isNomadBrand
      ? 'Brand Identity · Packaging Design'
      : project.category;

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--project-tilt-x', `${-y * 8}deg`);
    event.currentTarget.style.setProperty('--project-tilt-y', `${x * 8}deg`);
  };

  const resetPointerTilt = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.style.setProperty('--project-tilt-x', '0deg');
    event.currentTarget.style.setProperty('--project-tilt-y', '0deg');
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`project-editorial-card group min-w-0 ${stagger ? 'md:mt-14' : ''}`}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointerTilt}
        className={`project-preview-card relative block aspect-[4/3] max-h-[460px] w-full cursor-pointer overflow-hidden rounded-2xl border border-black/10 shadow-[0_16px_42px_rgba(33,31,27,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${isCraftHunt ? 'bg-[#F0E7DC]' : isNomadBrand ? 'bg-[#f7f6f1]' : 'bg-[#f5f3ed]'}`}
        aria-label={`Open ${project.title} case study`}
        aria-haspopup="dialog"
      >
        {isCraftHunt ? (
          <div className="flex h-full items-center justify-center gap-[clamp(5px,1.5vw,18px)] px-3 sm:px-5" aria-label="CraftHunt shopping app screens">
            {[
              { src: '/crafthunt-categories.png', alt: 'CraftHunt handmade categories screen', position: 'left' },
              { src: '/crafthunt-browse.png', alt: 'CraftHunt shopping homepage with handmade goods', position: 'center' },
              { src: '/crafthunt-product.png', alt: 'CraftHunt product detail screen with wishlist and add-to-bag controls', position: 'right' },
            ].map((screen) => (
              <div
                key={screen.position}
                className={`flex h-[min(320px,85%)] max-w-[31%] items-center overflow-hidden rounded-[18px] border-[5px] border-[#262522] bg-[#fffdf8] shadow-[0_14px_28px_rgba(50,40,30,0.2)] sm:rounded-[22px] sm:border-[6px] ${screen.position === 'center' ? 'z-10' : 'mt-5 opacity-90'}`}
              >
                <img src={screen.src} alt={screen.alt} loading="lazy" decoding="async" className="h-full w-auto max-w-full object-contain" />
              </div>
            ))}
          </div>
        ) : (
          <img
            src={previewImage}
            alt={`${project.title} project preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain p-3 sm:p-5"
          />
        )}
        <span className="sr-only">Open project case study</span>
      </button>

      <div className="flex items-start justify-between gap-4 px-1 pt-5">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold tracking-tight text-black sm:text-2xl">{projectTitle}</h3>
          <p className="mt-1 text-sm text-black/60">{projectLabel}</p>
        </div>
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`View ${project.title} case study`}
          className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 transition-colors hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}

export default function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() => {
    if (typeof window === 'undefined') return null;
    const projectId = new URLSearchParams(window.location.search).get('project');
    return featuredProjectsData.find((project) => project.id === projectId) ?? null;
  });

  const filters = ['All', 'Websites', 'Applications', 'Branding', 'Software', 'Creative Development'];

  const portfolioOrder = [...featuredProjectsData].sort((first, second) => {
    const priority = (project: ProjectItem) => project.id === 'proj8' ? 0 : project.id === 'nomad-brand-concept' ? 1 : 2;
    return priority(first) - priority(second);
  });
  const filteredProjects = portfolioOrder.filter((project) =>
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

      <div className="mx-auto max-w-[1280px] px-5 relative z-10 sm:px-8">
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
          className="mx-auto grid max-w-[1280px] grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 md:gap-y-16"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, index) => (
              <ProjectCard key={proj.id} project={proj} onOpen={navigateProject} stagger={index % 2 === 1} />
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
