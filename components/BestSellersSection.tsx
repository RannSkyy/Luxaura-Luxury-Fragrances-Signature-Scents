'use client';

import Image from 'next/image';
import {motion} from 'motion/react';
import {BEST_SELLERS, type FragranceProduct} from '@/lib/fragrances';
import WordRevealHeading from './WordRevealHeading';

interface BestSellersSectionProps {
  activeFeaturedId: string;
  onSelectFeatured: (id: string) => void;
  onInspectProduct: (product: FragranceProduct) => void;
  onAddToCart: (product: FragranceProduct) => void;
}

export default function BestSellersSection({
  activeFeaturedId,
  onSelectFeatured,
  onInspectProduct,
  onAddToCart,
}: BestSellersSectionProps) {
  return (
    <section id="best-sellers" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <WordRevealHeading
            as="h2"
            text="Our Best Sellers"
            className="font-serif text-3xl font-semibold tracking-tight text-[#161B22] sm:text-4xl"
          />
          <p className="mt-2.5 text-xs text-[#5A6577] sm:text-sm">
            Discover the fragrances our customers love the most
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {BEST_SELLERS.map((item, idx) => {
            const isDark = item.id === activeFeaturedId;

            return (
              <motion.article
                key={item.id}
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{y: -5}}
                onClick={() => onSelectFeatured(item.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition-colors duration-200 cursor-pointer ${
                  isDark
                    ? 'border-[#1A334B] bg-[#1A334B] text-white shadow-[0_18px_40px_rgba(26,51,75,0.2)]'
                    : 'border-[#E5EAF0] bg-[#FFFFFF] text-[#161B22] shadow-[0_8px_24px_rgba(26,51,75,0.04)] hover:border-[#C5D1DF]'
                }`}
              >
                <div>
                  <div
                    className={`relative mx-auto aspect-square w-full overflow-hidden rounded-xl ${
                      isDark ? 'bg-[#FFFFFF]' : 'bg-[#F8FAFC]'
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={`${item.name} — ${item.notesSummary}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      referrerPolicy="no-referrer"
                      className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-5 text-center">
                    <h3
                      className={`font-serif text-lg font-semibold tracking-tight ${
                        isDark ? 'text-white' : 'text-[#161B22]'
                      }`}
                    >
                      {item.name}
                    </h3>
                    <p
                      className={`mt-2 line-clamp-3 text-xs leading-relaxed ${
                        isDark ? 'text-[#D4DFEA]' : 'text-[#5A6577]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col items-center gap-3">
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`tabular-nums text-base font-bold ${
                        isDark ? 'text-white' : 'text-[#161B22]'
                      }`}
                    >
                      ${item.price}
                    </span>
                    {item.originalPrice ? (
                      <span
                        className={`tabular-nums text-xs line-through ${
                          isDark ? 'text-[#9FB2C7]' : 'text-[#8C98A8]'
                        }`}
                      >
                        ${item.originalPrice}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex w-full items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectProduct(item);
                      }}
                      className={`flex-1 rounded-full border py-2 text-xs font-medium cursor-pointer transition-colors ${
                        isDark
                          ? 'border-white/25 text-white hover:bg-white/10'
                          : 'border-[#D4DCE4] text-[#161B22] hover:border-[#1A334B]'
                      }`}
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(item);
                      }}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-medium cursor-pointer transition-colors ${
                        isDark
                          ? 'bg-white text-[#1A334B] hover:bg-[#EAF0F6]'
                          : 'bg-[#1A334B] text-white hover:bg-[#122538]'
                      }`}
                    >
                      <i className="ri-shopping-bag-line text-sm" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
