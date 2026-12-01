'use client';

import Image from 'next/image';
import {motion} from 'motion/react';
import {Lottie} from 'lottie-react';
import {LOTTIE_MIST_ANIMATION, STORY_BOTTLE_IMAGE} from '@/lib/fragrances';
import WordRevealHeading from './WordRevealHeading';

interface StorySectionProps {
  onViewCollection: () => void;
  onLearnMore: () => void;
}

export default function StorySection({
  onViewCollection,
  onLearnMore,
}: StorySectionProps) {
  return (
    <section id="story" className="bg-[#F7F9FB] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1A334B] via-[#213F5C] to-[#13263A] p-7 text-white shadow-[0_24px_60px_rgba(26,51,75,0.22)] sm:p-10 lg:p-14">
          {/* Subtle atmospheric glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#3A6087]/25 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Narrative & Slow-Looping Lottie Feature Accent */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-3.5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-[#122538] shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
                  <Image
                    src={STORY_BOTTLE_IMAGE}
                    alt="Luxaura Atelier Botanical Infusion"
                    fill
                    sizes="56px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <Lottie
                    src={LOTTIE_MIST_ANIMATION}
                    loop
                    autoplay
                    speed={0.45}
                    aria-label="Slow aromatic mist animation"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  />
                </div>
                <span className="text-xs font-medium tracking-wide text-[#C4D3E3]">
                  Maison Craftsmanship · Slow Botanical Infusion
                </span>
              </div>

              <WordRevealHeading
                as="h2"
                text="The Story Behind Luxaura Exquisite Fragrances"
                className="font-serif text-3xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-[2.35rem]"
              />

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#D0DCE8] sm:text-base">
                At Luxaura, we believe in the power of fragrance to transform moments into
                memories. Our mission is to provide you with high-quality, luxurious perfumes
                that enhance your personal style.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onViewCollection}
                  className="rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#1A334B] hover:bg-[#EAF0F6] cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
                >
                  View Collection
                </button>
                <button
                  type="button"
                  onClick={onLearnMore}
                  className="rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-xs font-medium text-white hover:bg-white/20 cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* Right Framed Noir Perfume Visual */}
            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <motion.div
                initial={false}
                whileHover={{scale: 1.02}}
                transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                className="relative w-full max-w-[360px] rounded-[2.25rem] border border-white/15 bg-[#2B4866]/55 p-4 shadow-[0_20px_45px_rgba(10,20,30,0.35)]"
              >
                <div className="rounded-[1.75rem] border border-white/10 bg-[#3B5977]/45 p-3">
                  <div className="relative aspect-square w-full overflow-hidden rounded-[1.35rem] bg-[#162739]">
                    <Image
                      src={STORY_BOTTLE_IMAGE}
                      alt="Luxaura smoky-black glass perfume bottle adorned with a black satin bow"
                      fill
                      sizes="(max-width: 768px) 90vw, 340px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
