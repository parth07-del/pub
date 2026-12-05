import {ArrowRight, Download, Github, Linkedin} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {useEffect, useState} from 'react';
import {HERO_ROLES, PORTFOLIO_DATA} from '../data/portfolio';
import {triggerResumeDownload} from '../utils/resumePdf';
import {QuantumOrb} from './QuantumOrb';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onResumeDownloaded: () => void;
}

export function HeroSection({theme, onResumeDownloaded}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(HERO_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setTypedText(HERO_ROLES[0]);
      return;
    }

    const currentRole = HERO_ROLES[roleIndex];
    let timeoutId: number;

    if (!isDeleting && typedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    } else {
      const speed = isDeleting ? 36 : 64;
      timeoutId = window.setTimeout(() => {
        const nextLen = isDeleting
          ? typedText.length - 1
          : typedText.length + 1;
        setTypedText(currentRole.slice(0, nextLen));
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedText, isDeleting, roleIndex, prefersReduced]);

  const nameChars = PORTFOLIO_DATA.personal.name.split('');

  const handleViewProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const handleDownload = () => {
    triggerResumeDownload();
    onResumeDownloaded();
  };

  const {linkedinUrl, githubUrl} = PORTFOLIO_DATA.personal;

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-[86vh] items-center pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Typography & Primary Actions */}
        <div className="lg:col-span-7">
          <motion.p
            initial={prefersReduced ? false : {opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="text-sm font-semibold tracking-wide text-[#2563EB] dark:text-[#00D9FF]"
          >
            {PORTFOLIO_DATA.personal.title}
          </motion.p>

          {/* Character-by-character Name Reveal */}
          <h1
            aria-label={PORTFOLIO_DATA.personal.name}
            className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1120] dark:text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]"
          >
            {nameChars.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={prefersReduced ? false : {opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{
                  duration: 0.35,
                  delay: prefersReduced ? 0 : idx * 0.024,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block whitespace-pre"
              >
                {char}
              </motion.span>
            ))}
          </h1>

          {/* Dynamic Typing Role Line */}
          <motion.div
            initial={prefersReduced ? false : {opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.28}}
            className="mt-3 flex min-h-[28px] items-center gap-2 font-mono text-sm text-[#1D4ED8] dark:text-[#93C5FD] sm:text-base"
          >
            <span>{typedText}</span>
            <span
              aria-hidden="true"
              className="inline-block h-4 w-[2px] animate-pulse bg-[#2563EB] dark:bg-[#00D9FF]"
            />
          </motion.div>

          {/* Concise Intro */}
          <motion.p
            initial={prefersReduced ? false : {opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.36, ease: [0.16, 1, 0.3, 1]}}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-[17px]"
          >
            {PORTFOLIO_DATA.personal.intro}
          </motion.p>

          {/* CTAs + Social Profiles */}
          <motion.div
            initial={prefersReduced ? false : {opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.44, ease: [0.16, 1, 0.3, 1]}}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={handleViewProjects}
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_10px_28px_rgba(37,99,235,0.38)] whitespace-nowrap shrink-0"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white/85 px-5 py-2.5 text-sm font-semibold text-[#0B1120] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/60 hover:text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-[#0B1124]/70 dark:text-[#F8FAFC] dark:hover:border-[#00D9FF]/70 dark:hover:bg-[#0B1124] dark:hover:text-[#F8FAFC] whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 text-[#2563EB] dark:text-[#00D9FF]" />
              <span>Download Resume</span>
            </button>

            <div className="flex items-center gap-2.5 pl-1">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white/85 text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/60 hover:text-[#2563EB] dark:border-[#38BDF8]/20 dark:bg-[#0B1124]/60 dark:text-[#CBD5E1] dark:hover:border-[#00D9FF]/60 dark:hover:text-[#00D9FF]"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white/85 text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/60 hover:text-[#2563EB] dark:border-[#38BDF8]/20 dark:bg-[#0B1124]/60 dark:text-[#CBD5E1] dark:hover:border-[#00D9FF]/60 dark:hover:text-[#00D9FF]"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Floating 3D Quantum Orb */}
        <motion.div
          initial={prefersReduced ? false : {opacity: 0, scale: 0.94}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
          className="lg:col-span-5"
        >
          <QuantumOrb theme={theme} />
        </motion.div>
      </div>
    </section>
  );
}
