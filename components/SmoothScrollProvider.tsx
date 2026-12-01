'use client';

import React, {createContext, useCallback, useContext, useEffect, useRef} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollToSection: (selectorOrId: string, offset?: number) => void;
  scrollToTop: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToSection: () => {},
  scrollToTop: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export default function SmoothScrollProvider({children}: {children: React.ReactNode}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((selectorOrId: string, offset = -76) => {
    const target = selectorOrId.startsWith('#') ? selectorOrId : `#${selectorOrId}`;
    const el = document.querySelector(target) as HTMLElement | null;
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {offset, duration: 1.1});
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({top, behavior: 'smooth'});
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {duration: 1.1});
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{scrollToSection, scrollToTop}}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
