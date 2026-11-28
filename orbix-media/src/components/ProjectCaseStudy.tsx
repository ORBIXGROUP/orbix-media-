import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectCaseStudyProps {
  project: ProjectItem;
  previousProject: ProjectItem;
  nextProject: ProjectItem;
  onClose: () => void;
  onNavigate: (project: ProjectItem) => void;
}

export default function ProjectCaseStudy({
  project,
  previousProject,
  nextProject,
  onClose,
  onNavigate,
}: ProjectCaseStudyProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onNavigate(previousProject);
      if (event.key === 'ArrowRight') onNavigate(nextProject);
      if (event.key === 'Tab') {
        const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements?.length) return;
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNavigate, previousProject, nextProject]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article
        ref={dialogRef}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto border-2 border-black bg-white text-black shadow-[8px_8px_0px_0px_rgba(191,255,0,1)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        aria-describedby="case-study-outcome"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b-2 border-black bg-white px-4 py-3 sm:px-6">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600">Orbix / Case study</p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center border-2 border-black bg-white transition-colors hover:bg-brand-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative h-[260px] self-start overflow-hidden border-b-2 border-black bg-gray-100 sm:h-[340px] lg:h-[440px] lg:border-b-0 lg:border-r-2">
            <img
              src={project.image}
              alt={`${project.title} case study visual`}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full ${project.filters?.includes('Software') || project.id === 'nomad-brand-concept' ? 'object-contain bg-[#F0E7DC] p-4 sm:p-6' : 'object-cover'}`}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-20 sm:p-8 sm:pt-24">
              <span className="inline-block border border-black bg-brand-green px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-black">
                {project.category}
              </span>
              <h2 id="case-study-title" className="mt-3 max-w-xl font-display text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
                {project.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-col p-5 sm:p-8">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">The brief</p>
            <p className="mt-3 text-sm leading-7 text-gray-700">{project.challenge}</p>

            <div className="my-6 border-t border-black/20" />
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">The approach</p>
            <p className="mt-3 text-sm leading-7 text-gray-700">{project.approach}</p>

            <div className="my-6 border-t border-black/20" />
            <div className="border-2 border-black bg-brand-green p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]">The outcome</p>
              <p id="case-study-outcome" className="mt-2 text-sm font-semibold leading-6">{project.outcome}</p>
            </div>

            <div className="mt-7">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">What we delivered</p>
              <ul className="mt-3 space-y-2">
                {project.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-2 text-sm leading-6 text-gray-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-black" aria-hidden="true" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="border border-black bg-gray-50 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wide">{tag}</span>
              ))}
            </div>

            <a href="#contact" onClick={onClose} className="neo-button mt-8 inline-flex w-fit items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-widest">
              Start a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {project.gallery?.length ? (
          <section aria-labelledby="project-gallery-title" className="border-t-2 border-black bg-[#faf8f3] p-5 sm:p-8">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">A closer look</p>
                <h3 id="project-gallery-title" className="mt-1 font-display text-xl font-black uppercase tracking-tight sm:text-2xl">{project.title} gallery</h3>
              </div>
              <p className="max-w-xs text-xs leading-5 text-gray-600">A compact look at the key visuals and screens behind this project.</p>
            </div>
            <div className={`grid grid-cols-1 gap-4 sm:gap-5 ${project.gallery.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {project.gallery.map((image) => (
                <figure key={image.src} className="overflow-hidden border-2 border-black bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <div className="aspect-[4/3] max-h-72 overflow-hidden bg-[#faf8f3] p-2 sm:p-3">
                    <a href={image.src} target="_blank" rel="noreferrer" aria-label={`Open full-resolution image: ${image.alt}`} className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                    <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="h-full w-full rounded-sm object-contain" />
                  </a>
                  </div>
                  <figcaption className="border-t border-black/15 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-wider text-gray-700">{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <nav aria-label="Browse case studies" className="grid grid-cols-2 border-t-2 border-black">
          <button
            type="button"
            onClick={() => onNavigate(previousProject)}
            className="flex min-h-16 items-center gap-3 border-r-2 border-black px-4 text-left transition-colors hover:bg-brand-green sm:px-6"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0"><span className="block font-mono text-[9px] uppercase tracking-widest text-gray-500">Previous project</span><span className="block truncate text-xs font-bold uppercase">{previousProject.title}</span></span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(nextProject)}
            className="flex min-h-16 items-center justify-end gap-3 px-4 text-right transition-colors hover:bg-brand-green sm:px-6"
          >
            <span className="min-w-0"><span className="block font-mono text-[9px] uppercase tracking-widest text-gray-500">Next project</span><span className="block truncate text-xs font-bold uppercase">{nextProject.title}</span></span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </nav>
      </article>
    </div>
  );
}
