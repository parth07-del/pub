import {BookOpen, GraduationCap} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {PORTFOLIO_DATA} from '../data/portfolio';

export function EducationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="education" className="relative z-10 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : {opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 'some'}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="mb-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#00D9FF]">
            Academic Path
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1120] dark:text-[#F8FAFC] sm:text-3xl [text-wrap:balance]">
            Education
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PORTFOLIO_DATA.education.map((edu, index) => {
            const Icon = edu.id === 'engineering' ? GraduationCap : BookOpen;
            return (
              <motion.article
                key={edu.id}
                initial={prefersReduced ? false : {opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 'some'}}
                transition={{
                  duration: 0.5,
                  delay: prefersReduced ? 0 : index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative rounded-2xl border border-[#CBD5E1]/80 bg-white/80 p-6 shadow-[0_8px_28px_rgba(15,23,42,0.05)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-[0_14px_36px_rgba(37,99,235,0.12)] dark:border-[#38BDF8]/15 dark:bg-[#0B1124]/65 dark:shadow-none dark:hover:border-[#00D9FF]/45 dark:hover:shadow-[0_12px_36px_rgba(37,99,235,0.14)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/10 text-[#2563EB] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#2563EB]/15 dark:border-[#38BDF8]/25 dark:bg-[#2563EB]/15 dark:text-[#00D9FF] dark:group-hover:bg-[#2563EB]/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#93C5FD]">
                      {edu.level}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#0B1120] dark:text-[#F8FAFC] sm:text-xl">
                      {edu.course}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#334155] dark:text-[#CBD5E1]">
                      {edu.college}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                      {edu.summary}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
