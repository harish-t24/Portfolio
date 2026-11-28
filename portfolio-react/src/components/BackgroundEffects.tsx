import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  speed: number;
  alpha: number;
  dx: number;
}

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resizeCanvas();

    const isMobile = width <= 768;
    const starCount = prefersReducedMotion ? 45 : isMobile ? 75 : 180;
    // Cap mobile starfield to ~30fps to prevent main-thread/GPU contention during touch scroll
    const frameInterval = isMobile ? 33 : 16;

    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.5,
      speed: Math.random() * 0.9 + 0.2,
      alpha: Math.random() * 0.65 + 0.25,
      dx: (Math.random() - 0.5) * 0.2,
    }));

    let rafId = 0;
    let resizeRaf = 0;
    let lastTime = 0;

    const drawFrame = (timestamp: number) => {
      if (prefersReducedMotion) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < stars.length; i++) {
          const star = stars[i];
          ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
          ctx.fillRect(star.x, star.y, star.radius * 1.6, star.radius * 1.6);
        }
        return;
      }

      if (timestamp - lastTime >= frameInterval) {
        lastTime = timestamp;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < stars.length; i++) {
          const star = stars[i];
          ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;

          if (star.radius < 1.2) {
            const size = star.radius * 1.8;
            ctx.fillRect(star.x, star.y, size, size);
          } else {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
          }

          star.y -= star.speed;
          star.x += star.dx;

          if (star.y < 0) {
            star.y = height;
            star.x = Math.random() * width;
          }
          if (star.x < 0) star.x = width;
          if (star.x > width) star.x = 0;
        }
      }

      if (!document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (!prefersReducedMotion) {
        lastTime = 0;
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const handleResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(resizeCanvas);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <>
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <canvas id="stars" ref={canvasRef} aria-hidden="true" />
    </>
  );
}
