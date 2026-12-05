import {useEffect, useRef} from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

interface QuantumBackgroundProps {
  theme: 'dark' | 'light';
}

export function QuantumBackground({theme}: QuantumBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const initParticles = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 18 : 36;
      particles = Array.from({length: count}, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: 1.1 + Math.random() * 1.4,
        alpha: 0.22 + Math.random() * 0.34,
      }));
    };

    const drawFrame = (move: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (move) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(56, 189, 248, ${p.alpha})`
          : `rgba(37, 99, 235, ${p.alpha * 0.65})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const lineAlpha = (1 - dist / 145) * (isDark ? 0.14 : 0.09);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isDark
              ? `rgba(49, 91, 255, ${lineAlpha})`
              : `rgba(37, 99, 235, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (move) {
        animationId = window.requestAnimationFrame(() => drawFrame(true));
      }
    };

    initParticles();
    drawFrame(!prefersReducedMotion);

    const onResize = () => {
      initParticles();
      if (prefersReducedMotion) drawFrame(false);
    };

    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [theme]);

  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slow Blue & Violet Aurora Gradients */}
      <div className="animate-aurora-a absolute -top-44 left-[8%] h-[520px] w-[520px] rounded-full bg-[#2563EB]/[0.08] blur-[130px] dark:bg-[#2563EB]/[0.13]" />
      <div className="animate-aurora-b absolute top-[32%] -right-32 h-[460px] w-[460px] rounded-full bg-[#7C3AED]/[0.06] blur-[140px] dark:bg-[#7C3AED]/[0.09]" />
      <div className="animate-aurora-a absolute -bottom-48 left-[28%] h-[420px] w-[540px] rounded-full bg-[#00D9FF]/[0.05] blur-[130px] dark:bg-[#00D9FF]/[0.07]" />

      {/* Subtle Animated Perspective Quantum Grid */}
      <div className="absolute inset-x-0 bottom-0 h-[44vh] overflow-hidden opacity-45 dark:opacity-35 [mask-image:linear-gradient(to_top,rgba(0,0,0,0.85),transparent)]">
        <div
          className="animate-quantum-grid absolute -inset-x-[35%] -top-12 h-[220%] origin-bottom"
          style={{
            backgroundImage: isDark
              ? 'linear-gradient(to right, rgba(49, 91, 255, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 217, 255, 0.14) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(37, 99, 235, 0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Minimal Floating Geometric Accents */}
      <svg
        className="absolute left-[6%] top-[24%] h-20 w-20 text-[#2563EB]/[0.10] dark:text-[#38BDF8]/[0.08]"
        viewBox="0 0 80 80"
        fill="none"
      >
        <polygon
          points="40,4 74,22 74,58 40,76 6,58 6,22"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <svg
        className="absolute right-[8%] top-[58%] h-24 w-24 text-[#7C3AED]/[0.09] dark:text-[#8B5CF6]/[0.08]"
        viewBox="0 0 96 96"
        fill="none"
      >
        <rect
          x="18"
          y="18"
          width="60"
          height="60"
          rx="4"
          transform="rotate(24 48 48)"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      {/* Low-Density Particle Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
