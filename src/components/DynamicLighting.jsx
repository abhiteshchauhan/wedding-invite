import { useEffect, useRef } from 'react';

export default function DynamicLighting() {
  const overlayRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    let targetX = 0.5;
    let targetY = 0.35;
    let currentX = 0.5;
    let currentY = 0.35;
    let lastMove = 0;
    let animId;

    const handlePointerMove = (e) => {
      targetX = e.clientX / Math.max(window.innerWidth, 1);
      targetY = e.clientY / Math.max(window.innerHeight, 1);
      lastMove = performance.now();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const tick = (now) => {
      // Subtle ambient drift when pointer hasn't moved recently
      if (now - lastMove > 3000) {
        const t = now * 0.00045;
        targetX = 0.5 + Math.sin(t) * 0.18;
        targetY = 0.35 + Math.cos(t * 0.8) * 0.12;
      }

      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      const lx = `${(currentX * 100).toFixed(2)}%`;
      const ly = `${(currentY * 100).toFixed(2)}%`;
      const sx = `${((0.5 - currentX) * 24).toFixed(1)}px`;
      const sy = `${((0.5 - currentY) * 20 + 10).toFixed(1)}px`;

      root.style.setProperty('--light-x', lx);
      root.style.setProperty('--light-y', ly);
      root.style.setProperty('--shadow-x', sx);
      root.style.setProperty('--shadow-y', sy);

      if (overlayRef.current) {
        overlayRef.current.style.background = `
          radial-gradient(620px circle at ${lx} ${ly}, rgba(225, 29, 46, 0.13), transparent 55%),
          radial-gradient(280px circle at ${lx} ${ly}, rgba(255, 255, 255, 0.05), transparent 60%)
        `;
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 mix-blend-screen transition-opacity duration-500"
    />
  );
}
