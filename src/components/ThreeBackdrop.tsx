import React, { useEffect, useRef } from 'react';

interface AmbientParticle {
  x: number;
  y: number;
  z: number;
  r: number;
  vx: number;
  vy: number;
  isAccent: boolean;
}

/**
 * Ultra-lightweight 2D canvas ambient particle field with subtle scroll parallax.
 * Replaces heavy WebGL setup with <2KB footprint and mobile-adaptive particle counts.
 */
export const ThreeBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: AmbientParticle[] = [];
    let rafId = 0;
    let lastRender = 0;
    let scrollOffset = window.scrollY;
    let smoothScroll = scrollOffset;

    const getColors = () => {
      const isDark = document.documentElement.classList.contains('dark');
      return {
        neutral: isDark ? 'rgba(255, 255, 255, 0.09)' : 'rgba(20, 20, 19, 0.055)',
        accent: isDark ? 'rgba(118, 189, 132, 0.19)' : 'rgba(63, 138, 84, 0.14)',
      };
    };

    let colors = getColors();

    const seedParticles = () => {
      const count = width < 640 ? 75 : 150;
      particles = Array.from({ length: count }, (_, i) => {
        const z = 0.25 + Math.random() * 0.75;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: 0.55 + z * 0.7,
          vx: (Math.random() - 0.5) * 0.14 * z,
          vy: (Math.random() - 0.5) * 0.10 * z,
          isAccent: i % 5 === 0,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0 || Math.abs(particles.length - (width < 640 ? 75 : 150)) > 20) {
        seedParticles();
      }
    };

    const onScroll = () => {
      scrollOffset = window.scrollY;
    };

    const themeObserver = new MutationObserver(() => {
      colors = getColors();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      if (document.hidden || now - lastRender < 24) return;
      lastRender = now;

      smoothScroll += (scrollOffset - smoothScroll) * 0.12;
      ctx.clearRect(0, 0, width, height);

      // Batch neutral particles then accent particles (only 2 fillStyle switches per frame)
      ctx.fillStyle = colors.neutral;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = (p.x + p.vx + width) % width;
        p.y = (p.y + p.vy + height) % height;
        if (p.isAccent) continue;
        const py = ((p.y - smoothScroll * 0.12 * p.z) % height + height) % height;
        ctx.moveTo(p.x + p.r, py);
        ctx.arc(p.x, py, p.r, 0, Math.PI * 2);
      }
      ctx.fill();

      ctx.fillStyle = colors.accent;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!p.isAccent) continue;
        const py = ((p.y - smoothScroll * 0.16 * p.z) % height + height) % height;
        ctx.moveTo(p.x + p.r * 1.15, py);
        ctx.arc(p.x, py, p.r * 1.15, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none"
    />
  );
};
