'use client';

import {useEffect, useRef} from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {annotate} from 'rough-notation';
import {
  HERO_PORTRAIT_IMAGE,
  PARTNER_CHANNELS,
  type PartnerChannel,
} from '@/lib/fragrances';
import VantaNetBackground from './VantaNetBackground';
import WordRevealHeading from './WordRevealHeading';

interface HeroSectionProps {
  onShopNow: () => void;
  onViewBestSellers: () => void;
  onSelectPartner: (partner: PartnerChannel) => void;
}

export default function HeroSection({
  onShopNow,
  onViewBestSellers,
  onSelectPartner,
}: HeroSectionProps) {
  const creatorRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = creatorRef.current;
    if (!el) return;

    let annotation: ReturnType<typeof annotate> | null = null;
    let hasShown = false;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    annotation = annotate(el, {
      type: 'highlight',
      color: '#FCE8B2',
      padding: [3, 7],
      animationDuration: prefersReducedMotion ? 0 : 950,
      multiline: true,
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasShown && annotation) {
            hasShown = true;
            annotation.show();
          }
        });
      },
      {threshold: 0.5},
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (annotation) {
        annotation.remove();
      }
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F7F9FB] pb-14 pt-10 sm:pb-20 sm:pt-14"
    >
      {/* Subtle transparent navy Vanta.js NET backdrop */}
      <VantaNetBackground />

      {/* Subtle architectural concentric background frames matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 z-0 h-[360px] w-[360px] -translate-x-1/2 rounded-[3.25rem] border border-[#E5EAF0]/75 bg-white/40 sm:h-[460px] sm:w-[480px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 z-0 h-[280px] w-[280px] -translate-x-1/2 rounded-[2.5rem] border border-[#E5EAF0]/80 bg-white/55 sm:h-[360px] sm:w-[370px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Hero Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <WordRevealHeading
            as="h1"
            immediate
            text="Elevate Your Essence with Premium Fragrances"
            className="font-serif text-[2.25rem] font-normal leading-[1.12] tracking-tight text-[#161B22] text-balance sm:text-5xl lg:text-[3.65rem]"
          />

          <motion.p
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5A6577] sm:text-base"
          >
            Welcome to LuxAura! Explore our collection of high-quality perfumes and find your
            perfect scent.
          </motion.p>

          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.48, ease: [0.16, 1, 0.3, 1]}}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={onShopNow}
              className="rounded-full bg-[#1A334B] px-7 py-2.5 text-xs font-medium text-white shadow-[0_8px_20px_rgba(26,51,75,0.22)] hover:bg-[#122538] cursor-pointer whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A334B] sm:text-sm"
            >
              Shop Now
            </button>
            <button
              type="button"
              onClick={onViewBestSellers}
              className="rounded-full border border-[#D4DCE4] bg-white px-7 py-2.5 text-xs font-medium text-[#161B22] hover:border-[#1A334B] hover:bg-[#F7F9FB] cursor-pointer whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A334B] sm:text-sm"
            >
              View
            </button>
          </motion.div>
        </div>

        {/* Wide Editorial Hero Portrait Frame */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-[#E5EAF0] bg-gradient-to-br from-[#DCE3EA] to-[#CBD4DE] shadow-[0_20px_50px_rgba(26,51,75,0.08)]"
        >
          <div className="relative aspect-[16/8.5] w-full sm:aspect-[16/7.6]">
            <Image
              src={HERO_PORTRAIT_IMAGE}
              alt="Woman holding a crimson glass Luxaura Eau de Parfum bottle in soft studio daylight"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 896px"
              referrerPolicy="no-referrer"
              className="object-cover object-[center_22%]"
            />
          </div>
        </motion.div>

        {/* Partner & Content Creator Bar with Rough Notation highlight */}
        <div className="mx-auto mt-10 max-w-3xl text-center sm:mt-12">
          <p className="text-xs leading-relaxed text-[#5A6577] sm:text-sm">
            See How We Partner with Top Social Media Networks &amp;{' '}
            <span
              ref={creatorRef}
              className="relative inline-block font-medium text-[#161B22]"
            >
              content creator
            </span>{' '}
            Communities to Enhance Your Experience:
          </p>

          <div className="mt-5 grid grid-cols-2 items-center justify-center gap-4 sm:flex sm:flex-wrap sm:gap-10">
            {PARTNER_CHANNELS.map((partner) => (
              <button
                key={partner.id}
                type="button"
                onClick={() => onSelectPartner(partner)}
                className="group inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-[#647082] hover:bg-white hover:text-[#1A334B] hover:shadow-sm cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A334B]"
              >
                <i
                  className={`${partner.iconClass} text-lg text-[#647082] group-hover:text-[#1A334B] transition-colors`}
                  aria-hidden="true"
                />
                <span className="text-base font-semibold tracking-tight">{partner.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
