'use client';

import {useEffect, useRef} from 'react';

interface VantaInstance {
  destroy: () => void;
}

export default function VantaNetBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let vantaEffect: VantaInstance | null = null;
    let isCancelled = false;

    const initVanta = async () => {
      try {
        const THREE = await import('three');
        const vantaModule = await import('vanta/dist/vanta.net.min');
        const NET = vantaModule.default;

        if (isCancelled || !el || typeof NET !== 'function') return;

        vantaEffect = NET({
          el,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x1a334b,
          backgroundColor: 0xf7f9fb,
          backgroundAlpha: 0.0,
          points: 9.0,
          maxDistance: 21.0,
          spacing: 19.0,
          showDots: true,
        });
      } catch {
        // Fallback gracefully if WebGL is disabled in headless or restricted browsers
      }
    };

    initVanta();

    return () => {
      isCancelled = true;
      if (vantaEffect) {
        try {
          vantaEffect.destroy();
        } catch {
          // Ignore teardown errors
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-[0.16] transition-opacity duration-700"
    />
  );
}
