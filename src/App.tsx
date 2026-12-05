import {ArrowUp, CheckCircle2} from 'lucide-react';
import {useCallback, useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {CustomCursor} from './components/CustomCursor';
import {EducationSection} from './components/EducationSection';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import {QuantumBackground} from './components/QuantumBackground';
import {ResumeSection} from './components/ResumeSection';
import {SkillsSection} from './components/SkillsSection';
import {PORTFOLIO_DATA} from './data/portfolio';

type ThemeMode = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('parth-portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('parth-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleResumeDownloaded = useCallback(() => {
    setToastMessage('Parth_Nandyalkar_Resume.pdf downloaded.');
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F4F7FC] text-[#0B1120] transition-colors duration-300 dark:bg-[#050814] dark:text-[#F8FAFC] antialiased">
      <QuantumBackground theme={theme} />
      <CustomCursor theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection
          theme={theme}
          onResumeDownloaded={handleResumeDownloaded}
        />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ResumeSection onResumeDownloaded={handleResumeDownloaded} />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-[#CBD5E1]/80 bg-[#F4F7FC]/85 py-6 backdrop-blur-md dark:border-[#38BDF8]/15 dark:bg-[#050814]/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-[#64748B] dark:text-[#94A3B8] sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name} ·{' '}
            {PORTFOLIO_DATA.personal.location}
          </p>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById('home')
                ?.scrollIntoView({behavior: 'smooth', block: 'start'});
            }}
            className="inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#00D9FF]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      {/* Non-blocking Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border border-[#CBD5E1] bg-white/95 px-4 py-3 text-xs font-medium text-[#0B1120] shadow-[0_12px_36px_rgba(15,23,42,0.18)] backdrop-blur-xl dark:border-[#38BDF8]/30 dark:bg-[#0B1124]/95 dark:text-[#F8FAFC] dark:shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#00D9FF]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
