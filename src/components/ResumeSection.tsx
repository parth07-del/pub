import {Download, Eye, FileText, X} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {useEffect, useState} from 'react';
import {PORTFOLIO_DATA} from '../data/portfolio';
import {triggerResumeDownload} from '../utils/resumePdf';

interface ResumeSectionProps {
  onResumeDownloaded: () => void;
}

export function ResumeSection({onResumeDownloaded}: ResumeSectionProps) {
  const prefersReduced = useReducedMotion();
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  const handleDownload = () => {
    triggerResumeDownload();
    onResumeDownloaded();
  };

  return (
    <section id="resume" className="relative z-10 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : {opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 'some'}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="relative overflow-hidden rounded-2xl border border-[#CBD5E1]/80 bg-gradient-to-br from-white/95 via-[#EFF6FF]/75 to-white/95 p-6 shadow-[0_10px_32px_rgba(15,23,42,0.06)] backdrop-blur-md dark:border-[#38BDF8]/20 dark:from-[#0B1124]/90 dark:via-[#0E1736]/80 dark:to-[#0B1124]/90 dark:shadow-none sm:p-9"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-[#2563EB]/20 dark:text-[#00D9FF]">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#00D9FF]">
                  Curriculum Vitae
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0B1120] dark:text-[#F8FAFC] sm:text-3xl [text-wrap:balance]">
                  Resume Download
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
                  Download a concise single-page PDF summary of my education,
                  technical skills, and featured projects.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1120] transition-colors hover:border-[#2563EB]/60 hover:text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-[#050814]/70 dark:text-[#F8FAFC] dark:hover:border-[#00D9FF]/60 dark:hover:bg-[#2563EB]/15 dark:hover:text-[#F8FAFC] whitespace-nowrap shrink-0"
              >
                <Eye className="h-4 w-4 text-[#2563EB] dark:text-[#00D9FF]" />
                <span>Preview</span>
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Resume Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          onClick={() => setPreviewOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/55 p-4 backdrop-blur-md dark:bg-[#02040B]/80"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.24)] dark:border-[#38BDF8]/25 dark:bg-[#0B1124] dark:shadow-[0_24px_60px_rgba(0,0,0,0.7)] sm:p-8"
          >
            <button
              type="button"
              aria-label="Close resume preview"
              onClick={() => setPreviewOpen(false)}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBD5E1] text-[#475569] transition-colors hover:border-[#2563EB]/60 hover:text-[#0B1120] dark:border-[#38BDF8]/20 dark:text-[#94A3B8] dark:hover:border-[#00D9FF]/60 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="border-b border-[#E2E8F0] pb-4 pr-10 dark:border-[#38BDF8]/15">
              <h3
                id="resume-preview-title"
                className="font-display text-2xl font-bold text-[#0B1120] dark:text-[#F8FAFC]"
              >
                {PORTFOLIO_DATA.personal.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#2563EB] dark:text-[#00D9FF]">
                {PORTFOLIO_DATA.personal.title}
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                {PORTFOLIO_DATA.personal.location} ·{' '}
                {PORTFOLIO_DATA.personal.email}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-medium text-[#2563EB] dark:text-[#93C5FD]">
                <a
                  href={PORTFOLIO_DATA.personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn Profile
                </a>
                <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#38BDF8]/40">
                  ·
                </span>
                <a
                  href={PORTFOLIO_DATA.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  github.com/parth07-del
                </a>
              </div>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#93C5FD]">
                  Education
                </h4>
                <div className="mt-2 space-y-2">
                  {PORTFOLIO_DATA.education.map((edu) => (
                    <div key={edu.id}>
                      <p className="font-semibold text-[#0B1120] dark:text-[#F8FAFC]">
                        {edu.level} — {edu.course}
                      </p>
                      <p className="text-[#64748B] dark:text-[#94A3B8]">
                        {edu.college}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#93C5FD]">
                  Technical Skills
                </h4>
                <div className="mt-2 space-y-1.5 text-[#475569] dark:text-[#CBD5E1]">
                  {PORTFOLIO_DATA.skills.map((cat) => (
                    <p key={cat.id}>
                      <span className="font-semibold text-[#0B1120] dark:text-[#F8FAFC]">
                        {cat.title}:
                      </span>{' '}
                      {cat.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#93C5FD]">
                  Featured Projects
                </h4>
                <div className="mt-2 space-y-2.5">
                  {PORTFOLIO_DATA.projects.map((proj) => (
                    <div key={proj.id}>
                      <p className="font-semibold text-[#0B1120] dark:text-[#F8FAFC]">
                        {proj.title}{' '}
                        <span className="font-mono text-xs font-normal text-[#2563EB] dark:text-[#93C5FD]">
                          ({proj.technologies.join(', ')})
                        </span>
                      </p>
                      <p className="text-[#475569] dark:text-[#CBD5E1]">
                        {proj.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#E2E8F0] pt-4 dark:border-[#38BDF8]/15">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#475569] transition-colors hover:text-[#0B1120] dark:border-[#38BDF8]/25 dark:text-[#CBD5E1] dark:hover:text-white"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
