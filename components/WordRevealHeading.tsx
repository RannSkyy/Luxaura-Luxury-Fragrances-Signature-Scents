'use client';

import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WordRevealHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export default function WordRevealHeading({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  delay = 0,
}: WordRevealHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const wordNodes = el.querySelectorAll<HTMLElement>('[data-word-reveal]');
    if (!wordNodes.length) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          wordNodes,
          {opacity: 0, y: 22},
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.065,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      } else {
        gsap.fromTo(
          wordNodes,
          {opacity: 0, y: 20},
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay, immediate, text]);

  const Tag = as;

  return (
    <Tag ref={headingRef} aria-label={text} className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <span data-word-reveal className="inline-block will-change-transform">
            {word}
          </span>
          {index < words.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  );
}
