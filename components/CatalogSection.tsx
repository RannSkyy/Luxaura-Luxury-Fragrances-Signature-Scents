'use client';

import Image from 'next/image';
import type {
  FragranceCategory,
  FragranceOccasion,
  FragranceProduct,
  PriceRangeKey,
} from '@/lib/fragrances';

interface CatalogSectionProps {
  products: FragranceProduct[];
  totalFilteredCount: number;
  selectedCategory: FragranceCategory | 'all';
  selectedPriceRange: PriceRangeKey;
  selectedOccasion: FragranceOccasion | 'all';
  onlySale: boolean;
  collectionFilter: 'all' | 'Signature' | 'Atelier Privé' | 'Botanical';
  currentPage: number;
  totalPages: number;
  activeHighlightId: string;
  onChangeCategory: (value: FragranceCategory | 'all') => void;
  onChangePriceRange: (value: PriceRangeKey) => void;
  onChangeOccasion: (value: FragranceOccasion | 'all') => void;
  onToggleSaleOnly: () => void;
  onChangeCollection: (value: 'all' | 'Signature' | 'Atelier Privé' | 'Botanical') => void;
  onResetFilters: () => void;
  onChangePage: (page: number) => void;
  onSelectCard: (productId: string) => void;
  onInspectProduct: (product: FragranceProduct) => void;
  onAddToCart: (product: FragranceProduct) => void;
}

export default function CatalogSection({
  products,
  totalFilteredCount,
  selectedCategory,
  selectedPriceRange,
  selectedOccasion,
  onlySale,
  collectionFilter,
  currentPage,
  totalPages,
  activeHighlightId,
  onChangeCategory,
  onChangePriceRange,
  onChangeOccasion,
  onToggleSaleOnly,
  onChangeCollection,
  onResetFilters,
  onChangePage,
  onSelectCard,
  onInspectProduct,
  onAddToCart,
}: CatalogSectionProps) {
  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedPriceRange !== 'all' ||
    selectedOccasion !== 'all' ||
    onlySale ||
    collectionFilter !== 'all';

  return (
    <section id="shop" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Filter Toolbar matching reference */}
        <div className="flex flex-col gap-4 border-b border-[#EDF1F5] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="text-xs font-semibold text-[#161B22] sm:text-sm">
              Filter By :
            </span>

            {/* Category Dropdown */}
            <label className="relative inline-flex items-center">
              <span className="sr-only">Filter by Category</span>
              <select
                value={selectedCategory}
                onChange={(e) =>
                  onChangeCategory(e.target.value as FragranceCategory | 'all')
                }
                className="appearance-none rounded-lg border border-transparent bg-[#F7F9FB] py-1.5 pl-3 pr-8 text-xs font-medium text-[#161B22] hover:border-[#D4DCE4] focus:border-[#1A334B] focus:outline-none cursor-pointer transition-colors sm:text-sm"
              >
                <option value="all">Category: All</option>
                <option value="Floral">Floral</option>
                <option value="Woody">Woody</option>
                <option value="Oriental">Oriental</option>
                <option value="Fresh">Fresh</option>
              </select>
              <i
                className="ri-arrow-down-s-line pointer-events-none absolute right-2.5 text-sm text-[#5A6577]"
                aria-hidden="true"
              />
            </label>

            {/* Price Range Dropdown */}
            <label className="relative inline-flex items-center">
              <span className="sr-only">Filter by Price Range</span>
              <select
                value={selectedPriceRange}
                onChange={(e) => onChangePriceRange(e.target.value as PriceRangeKey)}
                className="appearance-none rounded-lg border border-transparent bg-[#F7F9FB] py-1.5 pl-3 pr-8 text-xs font-medium text-[#161B22] hover:border-[#D4DCE4] focus:border-[#1A334B] focus:outline-none cursor-pointer transition-colors sm:text-sm"
              >
                <option value="all">Price Range: All</option>
                <option value="under-100">Under $100</option>
                <option value="100-150">$100 – $150</option>
                <option value="above-150">Above $150</option>
              </select>
              <i
                className="ri-arrow-down-s-line pointer-events-none absolute right-2.5 text-sm text-[#5A6577]"
                aria-hidden="true"
              />
            </label>

            {/* Occasions Dropdown */}
            <label className="relative inline-flex items-center">
              <span className="sr-only">Filter by Occasions</span>
              <select
                value={selectedOccasion}
                onChange={(e) =>
                  onChangeOccasion(e.target.value as FragranceOccasion | 'all')
                }
                className="appearance-none rounded-lg border border-transparent bg-[#F7F9FB] py-1.5 pl-3 pr-8 text-xs font-medium text-[#161B22] hover:border-[#D4DCE4] focus:border-[#1A334B] focus:outline-none cursor-pointer transition-colors sm:text-sm"
              >
                <option value="all">Occasions: All</option>
                <option value="Evening">Evening</option>
                <option value="Everyday">Everyday</option>
                <option value="Romantic">Romantic</option>
                <option value="Summer">Summer</option>
              </select>
              <i
                className="ri-arrow-down-s-line pointer-events-none absolute right-2.5 text-sm text-[#5A6577]"
                aria-hidden="true"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Collection & Sale quick toggle buttons */}
            <label className="relative inline-flex items-center">
              <span className="sr-only">Filter by Collection</span>
              <select
                value={collectionFilter}
                onChange={(e) =>
                  onChangeCollection(
                    e.target.value as 'all' | 'Signature' | 'Atelier Privé' | 'Botanical',
                  )
                }
                className="appearance-none rounded-lg border border-[#E5EAF0] bg-white py-1.5 pl-3 pr-8 text-xs font-medium text-[#5A6577] hover:border-[#1A334B] focus:border-[#1A334B] focus:outline-none cursor-pointer transition-colors"
              >
                <option value="all">All Collections</option>
                <option value="Signature">Signature Line</option>
                <option value="Atelier Privé">Atelier Privé</option>
                <option value="Botanical">Botanical Mist</option>
              </select>
              <i
                className="ri-arrow-down-s-line pointer-events-none absolute right-2.5 text-sm text-[#5A6577]"
                aria-hidden="true"
              />
            </label>

            <button
              type="button"
              onClick={onToggleSaleOnly}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                onlySale
                  ? 'border-[#1A334B] bg-[#1A334B] text-white'
                  : 'border-[#E5EAF0] bg-white text-[#5A6577] hover:border-[#1A334B] hover:text-[#161B22]'
              }`}
            >
              On Sale
            </button>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#1A334B] hover:bg-[#F7F9FB] cursor-pointer whitespace-nowrap transition-colors"
              >
                <i className="ri-refresh-line text-sm" aria-hidden="true" />
                <span>Reset ({totalFilteredCount})</span>
              </button>
            ) : (
              <span className="tabular-nums text-xs text-[#6B7789]">
                Showing {totalFilteredCount} scents
              </span>
            )}
          </div>
        </div>

        {/* Product Grid — Zero-delay smooth transitions on page switch */}
        {products.length === 0 ? (
          <div className="my-12 rounded-2xl border border-[#E5EAF0] bg-[#F7F9FB] px-6 py-14 text-center">
            <i
              className="ri-flask-line text-3xl text-[#5A6577]"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-serif text-xl font-medium text-[#161B22]">
              No matching fragrances found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-xs text-[#5A6577] sm:text-sm">
              Try broadening your category, price range, or occasion filter to discover more
              Luxaura creations.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 rounded-full bg-[#1A334B] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#122538] cursor-pointer transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const isDark = product.id === activeHighlightId;

              return (
                <article
                  key={product.id}
                  onClick={() => onSelectCard(product.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-1 cursor-pointer ${
                    isDark
                      ? 'border-[#1A334B] bg-[#1A334B] text-white shadow-[0_16px_36px_rgba(26,51,75,0.2)]'
                      : 'border-[#EDF1F5] bg-[#FAFBFC] text-[#161B22] hover:border-[#C5D1DF] hover:bg-white hover:shadow-[0_10px_28px_rgba(26,51,75,0.06)]'
                  }`}
                >
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
                      <Image
                        src={product.image}
                        alt={`${product.name} — ${product.notesSummary}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 260px"
                        referrerPolicy="no-referrer"
                        className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="mt-4 text-center">
                      <h3
                        className={`font-serif text-base font-semibold tracking-tight ${
                          isDark ? 'text-white' : 'text-[#161B22]'
                        }`}
                      >
                        {product.name}
                      </h3>
                      <p
                        className={`mt-1 text-xs ${
                          isDark ? 'text-[#CBD7E4]' : 'text-[#5A6577]'
                        }`}
                      >
                        {product.notesSummary}
                      </p>
                      <div className="mt-2.5 flex items-baseline justify-center gap-2">
                        <span
                          className={`tabular-nums text-sm font-bold ${
                            isDark ? 'text-white' : 'text-[#161B22]'
                          }`}
                        >
                          ${product.price}
                        </span>
                        {product.originalPrice ? (
                          <span
                            className={`tabular-nums text-[11px] line-through ${
                              isDark ? 'text-[#9FB2C7]' : 'text-[#8C98A8]'
                            }`}
                          >
                            ${product.originalPrice}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectProduct(product);
                      }}
                      className={`flex-1 rounded-full border py-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                        isDark
                          ? 'border-white/25 text-white hover:bg-white/10'
                          : 'border-[#D4DCE4] bg-white text-[#161B22] hover:border-[#1A334B]'
                      }`}
                    >
                      Quick View
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      aria-label={`Add ${product.name} to bag`}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full cursor-pointer transition-colors ${
                        isDark
                          ? 'bg-white text-[#1A334B] hover:bg-[#EAF0F6]'
                          : 'bg-[#1A334B] text-white hover:bg-[#122538]'
                      }`}
                    >
                      <i className="ri-add-line text-base" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination Bar matching reference (< 1 2 3 >) */}
        {totalPages > 1 ? (
          <nav
            aria-label="Catalog pagination"
            className="mt-10 flex items-center justify-center gap-2.5"
          >
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => onChangePage(Math.max(1, currentPage - 1))}
              aria-label="Previous page"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1A334B] text-white disabled:cursor-not-allowed disabled:bg-[#DCE3EA] disabled:text-[#7D8A9B] hover:bg-[#122538] cursor-pointer transition-colors"
            >
              <i className="ri-arrow-left-s-line text-base" aria-hidden="true" />
            </button>

            {Array.from({length: totalPages}, (_, idx) => idx + 1).map((page) => {
              const isCurrent = page === currentPage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => onChangePage(page)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`tabular-nums inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    isCurrent
                      ? 'border border-[#1A334B] bg-white text-[#161B22] shadow-xs'
                      : 'text-[#5A6577] hover:bg-[#F7F9FB] hover:text-[#161B22]'
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => onChangePage(Math.min(totalPages, currentPage + 1))}
              aria-label="Next page"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1A334B] text-white disabled:cursor-not-allowed disabled:bg-[#DCE3EA] disabled:text-[#7D8A9B] hover:bg-[#122538] cursor-pointer transition-colors"
            >
              <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
            </button>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
