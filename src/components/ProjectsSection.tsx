import {ArrowUpRight, Layers, X} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {useEffect, useMemo, useState} from 'react';
import {PORTFOLIO_DATA, type ProjectEntry} from '../data/portfolio';

type ProjectFilter = 'all' | 'ai' | 'security';

const FILTER_OPTIONS: {id: ProjectFilter; label: string}[] = [
  {id: 'all', label: 'All Projects'},
  {id: 'ai', label: 'AI & Optimization'},
  {id: 'security', label: 'Cybersecurity'},
];

export function ProjectsSection() {
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null,
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PORTFOLIO_DATA.projects;
    if (filter === 'ai') {
      return PORTFOLIO_DATA.projects.filter(
        (p) => p.id === 'phishing-detector' || p.id === 'greenq',
      );
    }
    return PORTFOLIO_DATA.projects.filter(
      (p) => p.id === 'packet-sniffer' || p.id === 'phishing-detector',
    );
  }, [filter]);

  return (
    <section id="projects" className="relative z-10 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : {opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 'some'}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#00D9FF]">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1120] dark:text-[#F8FAFC] sm:text-3xl [text-wrap:balance]">
              Featured Projects
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-[#CBD5E1]/80 bg-white/80 p-1 backdrop-blur-md dark:border-[#38BDF8]/15 dark:bg-[#0B1124]/75"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0B1120] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const hasImageError = Boolean(failedImages[project.id]);
            return (
              <motion.article
                key={project.id}
                layout
                initial={prefersReduced ? false : {opacity: 0, y: 22}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 'some'}}
                transition={{
                  duration: 0.45,
                  delay: prefersReduced ? 0 : index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/80 bg-white/85 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-[0_16px_38px_rgba(37,99,235,0.14)] dark:border-[#38BDF8]/15 dark:bg-[#0B1124]/65 dark:shadow-none dark:hover:border-[#00D9FF]/45 dark:hover:shadow-[0_14px_38px_rgba(37,99,235,0.16)]"
              >
                {/* Visual Preview */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#050814] dark:border-[#38BDF8]/15">
                  {!hasImageError ? (
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1124] via-[#132046] to-[#050814] p-6 text-center">
                      <Layers className="mb-2 h-8 w-8 text-[#00D9FF]" />
                      <span className="font-display text-sm font-semibold text-[#E2E8F0]">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/65 via-transparent to-transparent dark:from-[#0B1124]/85"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    <span className="font-mono text-[#2563EB] dark:text-[#00D9FF] tabular-nums">
                      {project.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#0B1120] dark:text-[#F8FAFC] sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {project.description}
                  </p>

                  {/* Unboxed Technology Metadata */}
                  <p className="mt-4 border-t border-[#E2E8F0] pt-3 font-mono text-xs text-[#1D4ED8] dark:border-[#38BDF8]/10 dark:text-[#93C5FD]">
                    {project.technologies.join(' · ')}
                  </p>

                  {/* Actions */}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0B1120] transition-colors hover:border-[#2563EB]/60 hover:bg-[#EFF6FF] hover:text-[#2563EB] dark:border-[#38BDF8]/25 dark:bg-[#050814]/70 dark:text-[#F8FAFC] dark:hover:border-[#00D9FF]/60 dark:hover:bg-[#2563EB]/20 dark:hover:text-[#F8FAFC] whitespace-nowrap shrink-0"
                    >
                      <span>Project Details</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/55 p-4 backdrop-blur-md dark:bg-[#02040B]/80"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.22)] dark:border-[#38BDF8]/25 dark:bg-[#0B1124] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-8"
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBD5E1] text-[#475569] transition-colors hover:border-[#2563EB]/60 hover:text-[#0B1120] dark:border-[#38BDF8]/20 dark:text-[#94A3B8] dark:hover:border-[#00D9FF]/60 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#00D9FF]">
              Project {selectedProject.number} · {selectedProject.category}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 pr-10 font-display text-2xl font-bold text-[#0B1120] dark:text-[#F8FAFC]"
            >
              {selectedProject.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
              {selectedProject.description}
            </p>

            <div className="mt-5 border-t border-[#E2E8F0] pt-4 dark:border-[#38BDF8]/15">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8]">
                Key Concepts &amp; Focus
              </p>
              <ul className="mt-3 space-y-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#1E293B] dark:text-[#E2E8F0]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#00D9FF]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-[#E2E8F0] pt-4 dark:border-[#38BDF8]/15">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8]">
                Technologies
              </p>
              <p className="mt-2 font-mono text-xs text-[#1D4ED8] dark:text-[#93C5FD]">
                {selectedProject.technologies.join(' · ')}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>Visit Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex min-h-[42px] items-center rounded-lg border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#475569] transition-colors hover:border-[#2563EB]/60 hover:text-[#0B1120] dark:border-[#38BDF8]/25 dark:text-[#CBD5E1] dark:hover:border-[#00D9FF]/60 dark:hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
