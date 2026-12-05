import {useEffect, useRef} from 'react';

interface SphereNode {
  x: number;
  y: number;
  z: number;
  isCyan: boolean;
}

interface QuantumOrbProps {
  theme: 'dark' | 'light';
}

export function QuantumOrb({theme}: QuantumOrbProps) {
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

    const nodeCount = 78;
    const nodes: SphereNode[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      nodes.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        isCyan: i % 3 === 0,
      });
    }

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let angle = 0;
    let rafId = 0;

    const setupSize = () => {
      const rect = canvas.getBoundingClientRect();
      const size = Math.max(rect.width, 260);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return size;
    };

    let size = setupSize();

    const onResize = () => {
      size = setupSize();
      if (prefersReducedMotion) draw();
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.48;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.48;
    };

    const draw = () => {
      const isDark = themeRef.current === 'dark';
      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.31;

      ctx.clearRect(0, 0, size, size);

      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;

      if (!prefersReducedMotion) {
        angle += 0.0045;
      }

      const rotY = angle + pointerX;
      const rotX = 0.28 + pointerY;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Ambient inner core glow
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius * 1.48);
      if (isDark) {
        glow.addColorStop(0, 'rgba(0, 217, 255, 0.22)');
        glow.addColorStop(0.45, 'rgba(37, 99, 235, 0.14)');
        glow.addColorStop(1, 'rgba(5, 8, 20, 0)');
      } else {
        glow.addColorStop(0, 'rgba(37, 99, 235, 0.16)');
        glow.addColorStop(0.5, 'rgba(124, 58, 237, 0.09)');
        glow.addColorStop(1, 'rgba(244, 247, 252, 0)');
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // Tilted orbital rings
      const drawOrbit = (
        rx: number,
        ry: number,
        tilt: number,
        color: string,
      ) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      };

      drawOrbit(
        radius * 1.34,
        radius * 0.44,
        -0.45 + pointerX * 0.3,
        isDark ? 'rgba(0, 217, 255, 0.30)' : 'rgba(37, 99, 235, 0.32)',
      );
      drawOrbit(
        radius * 1.24,
        radius * 0.38,
        0.72 - pointerY * 0.3,
        isDark ? 'rgba(139, 92, 246, 0.28)' : 'rgba(124, 58, 237, 0.26)',
      );
      drawOrbit(
        radius * 1.16,
        radius * 1.16,
        0,
        isDark ? 'rgba(56, 189, 248, 0.10)' : 'rgba(37, 99, 235, 0.12)',
      );

      // Project 3D nodes
      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;
        const perspective = 2.6 / (2.6 - z2);
        return {
          px: cx + x1 * radius * perspective,
          py: cy + y2 * radius * perspective,
          z: z2,
          scale: perspective,
          isCyan: n.isCyan,
        };
      });

      // Connect nearby lattice nodes
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dist = Math.hypot(a.px - b.px, a.py - b.py);
          if (dist < radius * 0.56) {
            const depthAlpha = Math.max(
              0.06,
              ((a.z + b.z) * 0.5 + 1) * (isDark ? 0.17 : 0.15),
            );
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = isDark
              ? `rgba(49, 91, 255, ${depthAlpha})`
              : `rgba(37, 99, 235, ${depthAlpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw nodes sorted back-to-front
      projected
        .slice()
        .sort((a, b) => a.z - b.z)
        .forEach((p) => {
          const alpha = 0.28 + ((p.z + 1) / 2) * 0.7;
          const dotRadius = (p.isCyan ? 2.2 : 1.75) * p.scale;
          ctx.beginPath();
          ctx.arc(p.px, p.py, dotRadius, 0, Math.PI * 2);
          if (isDark) {
            ctx.fillStyle = p.isCyan
              ? `rgba(0, 217, 255, ${alpha})`
              : `rgba(96, 165, 250, ${alpha})`;
          } else {
            ctx.fillStyle = p.isCyan
              ? `rgba(37, 99, 235, ${alpha})`
              : `rgba(124, 58, 237, ${alpha * 0.85})`;
          }
          ctx.fill();
        });

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, {passive: true});
    draw();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [theme]);

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[380px]">
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full border border-[#2563EB]/20 bg-white/50 shadow-[0_12px_40px_rgba(37,99,235,0.08)] backdrop-blur-sm dark:border-[#38BDF8]/15 dark:bg-[#0B1124]/45 dark:shadow-none"
      />
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D Quantum Lattice Visualization"
        className="relative z-10 h-full w-full"
      />
    </div>
  );
}
