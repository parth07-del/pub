import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Network,
  Presentation,
  Shield,
  Terminal,
  Wrench,
} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import type {ComponentType} from 'react';
import {PORTFOLIO_DATA} from '../data/portfolio';

const CATEGORY_ICON_MAP: Record<string, ComponentType<{className?: string}>> = {
  programming: Code2,
  database: Database,
  tools: Wrench,
  interests: BrainCircuit,
};

const SKILL_ICON_MAP: Record<string, ComponentType<{className?: string}>> = {
  Python: Terminal,
  C: Cpu,
  Java: Code2,
  SQL: Database,
  DBMS: Layers,
  Git: GitBranch,
  'VS Code': Code2,
  Excel: FileSpreadsheet,
  PowerPoint: Presentation,
  'Artificial Intelligence': BrainCircuit,
  'Machine Learning': Cpu,
  Cybersecurity: Shield,
  'Data Structures': Network,
};

export function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" className="relative z-10 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : {opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 'some'}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="mb-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#00D9FF]">
            Capabilities
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1120] dark:text-[#F8FAFC] sm:text-3xl [text-wrap:balance]">
            Technical Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PORTFOLIO_DATA.skills.map((category, catIdx) => {
            const CategoryIcon = CATEGORY_ICON_MAP[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={prefersReduced ? false : {opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 'some'}}
                transition={{
                  duration: 0.45,
                  delay: prefersReduced ? 0 : catIdx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl border border-[#CBD5E1]/80 bg-white/80 p-6 shadow-[0_8px_28px_rgba(15,23,42,0.05)] backdrop-blur-md dark:border-[#38BDF8]/15 dark:bg-[#0B1124]/60 dark:shadow-none"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2563EB]/20 bg-[#2563EB]/10 text-[#2563EB] dark:border-[#38BDF8]/25 dark:bg-[#2563EB]/15 dark:text-[#00D9FF]">
                    <CategoryIcon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0B1120] dark:text-[#F8FAFC]">
                    {category.title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {category.items.map((skill, skillIdx) => {
                    const SkillIcon = SKILL_ICON_MAP[skill] || Cpu;
                    return (
                      <motion.div
                        key={skill}
                        initial={prefersReduced ? false : {opacity: 0, scale: 0.96}}
                        whileInView={{opacity: 1, scale: 1}}
                        viewport={{once: true, amount: 'some'}}
                        transition={{
                          duration: 0.3,
                          delay: prefersReduced
                            ? 0
                            : catIdx * 0.05 + skillIdx * 0.04,
                        }}
                        className="group flex items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 transition-all duration-200 hover:border-[#2563EB]/45 hover:bg-[#EFF6FF] hover:shadow-[0_4px_14px_rgba(37,99,235,0.10)] dark:border-[#38BDF8]/15 dark:bg-[#050814]/65 dark:hover:border-[#00D9FF]/50 dark:hover:bg-[#2563EB]/12 dark:hover:shadow-[0_0_16px_rgba(0,217,255,0.12)]"
                      >
                        <SkillIcon className="h-4 w-4 shrink-0 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#38BDF8] dark:group-hover:text-[#00D9FF]" />
                        <span className="truncate text-sm font-medium text-[#1E293B] dark:text-[#E2E8F0]">
                          {skill}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
