import {motion, useReducedMotion} from 'motion/react';
import {PORTFOLIO_DATA} from '../data/portfolio';

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="relative z-10 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : {opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 'some'}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="rounded-2xl border border-[#CBD5E1]/80 bg-white/80 p-6 shadow-[0_10px_34px_rgba(15,23,42,0.05)] backdrop-blur-md dark:border-[#38BDF8]/15 dark:bg-[#0B1124]/60 dark:shadow-none sm:p-9"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#00D9FF]">
                About Me
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1120] dark:text-[#F8FAFC] sm:text-3xl [text-wrap:balance]">
                Curiosity turned into practical code.
              </h2>
            </div>

            <div className="space-y-4 lg:col-span-8">
              {PORTFOLIO_DATA.about.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={prefersReduced ? false : {opacity: 0, y: 12}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 'some'}}
                  transition={{
                    duration: 0.45,
                    delay: prefersReduced ? 0 : index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="max-w-3xl text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                >
                  {paragraph}
                </motion.p>
              ))}

              <div className="border-t border-[#E2E8F0] pt-4 dark:border-[#38BDF8]/15">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
                  <span className="font-semibold text-[#2563EB] dark:text-[#00D9FF]">
                    Interests
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[#CBD5E1] dark:text-[#38BDF8]/40"
                  >
                    ·
                  </span>
                  {PORTFOLIO_DATA.about.interests.map((interest, idx) => (
                    <span
                      key={interest}
                      className="inline-flex items-center gap-3"
                    >
                      <span className="text-[#0B1120] dark:text-[#E2E8F0]">
                        {interest}
                      </span>
                      {idx < PORTFOLIO_DATA.about.interests.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="text-[#CBD5E1] dark:text-[#38BDF8]/40"
                        >
                          |
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
