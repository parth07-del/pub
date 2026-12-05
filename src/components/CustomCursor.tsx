import {useEffect, useRef} from 'react';

interface TrailParticle {
  x: number;
  y: number;
  alpha: number;
  radius: number;
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface CustomCursorProps {
  theme: 'dark' | 'light';
}

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';

export function CustomCursor({theme}: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointer.matches || reducedMotion.matches) {
      document.documentElement.classList.remove('quantum-cursor-active');
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const canvas = canvasRef.current;
    if (!dot || !ring || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    document.documentElement.classList.add('quantum-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastTrailX = -100;
    let lastTrailY = -100;
    let isVisible = false;
    let isHovering = false;
    let rafId = 0;

    const trail: TrailParticle[] = [];
    const ripples: ClickRipple[] = [];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const updateVisibility = (visible: boolean) => {
      isVisible = visible;
      dot.style.opacity = visible ? '1' : '0';
      ring.style.opacity = visible ? '1' : '0';
    };

    const applyHoverStyles = (hovering: boolean) => {
      const isDark = themeRef.current === 'dark';
      if (hovering) {
        ring.style.width = '46px';
        ring.style.height = '46px';
        ring.style.borderColor = isDark
          ? 'rgba(0, 217, 255, 0.85)'
          : 'rgba(37, 99, 235, 0.85)';
        ring.style.backgroundColor = isDark
          ? 'rgba(37, 99, 235, 0.10)'
          : 'rgba(37, 99, 235, 0.08)';
        ring.style.boxShadow = isDark
          ? '0 0 18px rgba(0, 217, 255, 0.28)'
          : '0 0 14px rgba(37, 99, 235, 0.20)';
      } else {
        ring.style.width = '32px';
        ring.style.height = '32px';
        ring.style.borderColor = isDark
          ? 'rgba(56, 189, 248, 0.48)'
          : 'rgba(37, 99, 235, 0.45)';
        ring.style.backgroundColor = 'transparent';
        ring.style.boxShadow = isDark
          ? '0 0 10px rgba(37, 99, 235, 0.16)'
          : '0 0 8px rgba(37, 99, 235, 0.12)';
      }
    };

    applyHoverStyles(false);

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
        updateVisibility(true);
      }

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      const target = e.target as HTMLElement | null;
      const nextHover = Boolean(target?.closest(CLICKABLE_SELECTOR));
      if (nextHover !== isHovering) {
        isHovering = nextHover;
        applyHoverStyles(isHovering);
      }

      if (Math.hypot(mouseX - lastTrailX, mouseY - lastTrailY) > 10) {
        lastTrailX = mouseX;
        lastTrailY = mouseY;
        trail.push({
          x: mouseX,
          y: mouseY,
          alpha: 0.45,
          radius: 1.8,
        });
        if (trail.length > 14) trail.shift();
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.65,
      });
    };

    const onMouseLeave = () => {
      updateVisibility(false);
    };

    const render = () => {
      const isDark = themeRef.current === 'dark';
      const rgb = isDark ? '0, 217, 255' : '37, 99, 235';

      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.alpha -= 0.028;
        p.radius *= 0.96;
        if (p.alpha <= 0.02) {
          trail.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 1.65;
        r.alpha -= 0.035;
        if (r.alpha <= 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${r.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    const onPointerChange = () => {
      if (!finePointer.matches || reducedMotion.matches) {
        document.documentElement.classList.remove('quantum-cursor-active');
        updateVisibility(false);
      }
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', onMouseMove, {passive: true});
    window.addEventListener('mousedown', onMouseDown, {passive: true});
    document.addEventListener('mouseleave', onMouseLeave);
    finePointer.addEventListener('change', onPointerChange);
    reducedMotion.addEventListener('change', onPointerChange);

    rafId = window.requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('quantum-cursor-active');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      finePointer.removeEventListener('change', onPointerChange);
      reducedMotion.removeEventListener('change', onPointerChange);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden [@media(pointer:fine)]:block [@media(prefers-reduced-motion:reduce)]:hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-[#2563EB]/45 dark:border-[#38BDF8]/50 opacity-0 transition-[width,height,border-color,background-color,box-shadow,opacity] duration-150 ease-out"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#00D9FF] opacity-0 shadow-[0_0_10px_#2563EB] dark:shadow-[0_0_12px_#00D9FF] transition-opacity duration-150"
      />
    </div>
  );
}
