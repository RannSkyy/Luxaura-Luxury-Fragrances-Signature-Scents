'use client';

import {useEffect, useMemo, useState} from 'react';
import {
  BEST_SELLERS,
  CATALOG_PRODUCTS,
  type FragranceCategory,
  type FragranceOccasion,
  type FragranceProduct,
  type PartnerChannel,
  type PriceRangeKey,
} from '@/lib/fragrances';
import SmoothScrollProvider, {useSmoothScroll} from '@/components/SmoothScrollProvider';
import Navbar, {type NavSectionKey} from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BestSellersSection from '@/components/BestSellersSection';
import StorySection from '@/components/StorySection';
import CatalogSection from '@/components/CatalogSection';
import DiscoveryAndContactSection from '@/components/DiscoveryAndContactSection';
import {
  AuthModal,
  BrandStoryModal,
  CartDrawer,
  PartnerChannelModal,
  ProductQuickViewModal,
  type CartItem,
} from '@/components/StorefrontModals';

const ITEMS_PER_PAGE = 8;

function LuxauraStorefrontContent() {
  const {scrollToSection} = useSmoothScroll();

  const [activeNav, setActiveNav] = useState<NavSectionKey>('home');
  const [featuredBestSellerId, setFeaturedBestSellerId] = useState<string>(
    BEST_SELLERS[2].id,
  );
  const [catalogHighlightId, setCatalogHighlightId] = useState<string>(
    CATALOG_PRODUCTS[3].id,
  );

  // Catalog Filters & Pagination
  const [selectedCategory, setSelectedCategory] = useState<FragranceCategory | 'all'>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRangeKey>('all');
  const [selectedOccasion, setSelectedOccasion] = useState<FragranceOccasion | 'all'>('all');
  const [onlySale, setOnlySale] = useState(false);
  const [collectionFilter, setCollectionFilter] = useState<
    'all' | 'Signature' | 'Atelier Privé' | 'Botanical'
  >('all');
  const [currentPage, setCurrentPage] = useState(1);

  // Cart & Modals
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<FragranceProduct | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup' | null>(null);
  const [currentUser, setCurrentUser] = useState<{name: string; email: string} | null>(
    null,
  );
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<PartnerChannel | null>(null);
  const [showAllPartners, setShowAllPartners] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hydrate persisted cart & user session on client
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const savedCart = localStorage.getItem('luxaura_cart');
        if (savedCart) {
          const parsed = JSON.parse(savedCart) as Array<{
            id: string;
            quantity: number;
            selectedVolume: number;
          }>;
          const allProducts = [...BEST_SELLERS, ...CATALOG_PRODUCTS];
          const hydrated = parsed
            .map((entry) => {
              const found = allProducts.find((p) => p.id === entry.id);
              if (!found) return null;
              return {
                product: found,
                quantity: entry.quantity,
                selectedVolume: entry.selectedVolume,
              };
            })
            .filter((x): x is CartItem => x !== null);
          if (hydrated.length > 0) {
            setCartItems(hydrated);
          }
        }

        const savedUser = localStorage.getItem('luxaura_user');
        if (savedUser) {
          setCurrentUser(JSON.parse(savedUser));
        }
      } catch {
        // Ignore malformed storage
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      const serializable = cartItems.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
        selectedVolume: item.selectedVolume,
      }));
      localStorage.setItem('luxaura_cart', JSON.stringify(serializable));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleSelectNav = (key: NavSectionKey) => {
    setActiveNav(key);
    if (key === 'home') {
      scrollToSection('#hero', -64);
    } else if (key === 'best-sellers') {
      scrollToSection('#best-sellers', -64);
    } else if (key === 'shop') {
      setOnlySale(false);
      scrollToSection('#shop', -64);
    } else if (key === 'sale') {
      setOnlySale(true);
      setCurrentPage(1);
      scrollToSection('#shop', -64);
    } else if (key === 'collections') {
      scrollToSection('#collections', -64);
    }
  };

  const filteredProducts = useMemo(() => {
    return CATALOG_PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (selectedOccasion !== 'all' && product.occasion !== selectedOccasion) {
        return false;
      }
      if (collectionFilter !== 'all' && product.collectionTag !== collectionFilter) {
        return false;
      }
      if (onlySale && !product.isOnSale) {
        return false;
      }
      if (selectedPriceRange === 'under-100' && product.price >= 100) {
        return false;
      }
      if (
        selectedPriceRange === '100-150' &&
        (product.price < 100 || product.price > 150)
      ) {
        return false;
      }
      if (selectedPriceRange === 'above-150' && product.price <= 150) {
        return false;
      }
      return true;
    });
  }, [
    collectionFilter,
    onlySale,
    selectedCategory,
    selectedOccasion,
    selectedPriceRange,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedPriceRange('all');
    setSelectedOccasion('all');
    setOnlySale(false);
    setCollectionFilter('all');
    setCurrentPage(1);
  };

  const handleAddToCart = (product: FragranceProduct, volumeMl?: number) => {
    const vol = volumeMl ?? product.volumeMl;
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedVolume === vol,
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + 1,
        };
        return next;
      }
      return [...prev, {product, quantity: 1, selectedVolume: vol}];
    });
    showToast(`Added ${product.name} (${vol}ml) to bag`);
  };

  const handleUpdateQty = (productId: string, volume: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedVolume === volume) {
            return {...item, quantity: item.quantity + delta};
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string, volume: number) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.selectedVolume === volume),
      ),
    );
  };

  // Scrollspy: update active navbar link automatically while scrolling
  useEffect(() => {
    const updateActiveNavOnScroll = () => {
      const scrollMarker = window.scrollY + 180;
      const sections: Array<{id: string; key: NavSectionKey}> = [
        {id: 'collections', key: 'collections'},
        {id: 'shop', key: onlySale ? 'sale' : 'shop'},
        {id: 'story', key: 'collections'},
        {id: 'best-sellers', key: 'best-sellers'},
        {id: 'hero', key: 'home'},
      ];

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (scrollMarker >= el.offsetTop) {
          setActiveNav((prev) => (prev === sec.key ? prev : sec.key));
          return;
        }
      }
      setActiveNav('home');
    };

    updateActiveNavOnScroll();
    window.addEventListener('scroll', updateActiveNavOnScroll, {passive: true});
    return () => window.removeEventListener('scroll', updateActiveNavOnScroll);
  }, [onlySale]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F7F9FB] pt-16 text-[#161B22]">
      <Navbar
        activeNav={activeNav}
        cartCount={totalCartCount}
        currentUser={currentUser}
        onSelectNav={handleSelectNav}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onLogout={() => {
          setCurrentUser(null);
          localStorage.removeItem('luxaura_user');
          showToast('Signed out of Luxaura');
        }}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <HeroSection
          onShopNow={() => handleSelectNav('shop')}
          onViewBestSellers={() => handleSelectNav('best-sellers')}
          onSelectPartner={(partner) => {
            setShowAllPartners(false);
            setSelectedPartner(partner);
          }}
        />

        <BestSellersSection
          activeFeaturedId={featuredBestSellerId}
          onSelectFeatured={(id) => setFeaturedBestSellerId(id)}
          onInspectProduct={(product) => setQuickViewProduct(product)}
          onAddToCart={(product) => handleAddToCart(product)}
        />

        <StorySection
          onViewCollection={() => {
            setCollectionFilter('Atelier Privé');
            setCurrentPage(1);
            scrollToSection('#shop', -64);
          }}
          onLearnMore={() => setIsStoryModalOpen(true)}
        />

        <CatalogSection
          products={paginatedProducts}
          totalFilteredCount={filteredProducts.length}
          selectedCategory={selectedCategory}
          selectedPriceRange={selectedPriceRange}
          selectedOccasion={selectedOccasion}
          onlySale={onlySale}
          collectionFilter={collectionFilter}
          currentPage={safePage}
          totalPages={totalPages}
          activeHighlightId={catalogHighlightId}
          onChangeCategory={(val) => {
            setSelectedCategory(val);
            setCurrentPage(1);
          }}
          onChangePriceRange={(val) => {
            setSelectedPriceRange(val);
            setCurrentPage(1);
          }}
          onChangeOccasion={(val) => {
            setSelectedOccasion(val);
            setCurrentPage(1);
          }}
          onToggleSaleOnly={() => {
            setOnlySale((prev) => !prev);
            setCurrentPage(1);
          }}
          onChangeCollection={(val) => {
            setCollectionFilter(val);
            setCurrentPage(1);
          }}
          onResetFilters={handleResetFilters}
          onChangePage={(page) => {
            setCurrentPage(page);
            const shopEl = document.getElementById('shop');
            if (shopEl && shopEl.getBoundingClientRect().top < 72) {
              scrollToSection('#shop', -64);
            }
          }}
          onSelectCard={(id) => setCatalogHighlightId(id)}
          onInspectProduct={(product) => setQuickViewProduct(product)}
          onAddToCart={(product) => handleAddToCart(product)}
        />

        <DiscoveryAndContactSection
          onOpenFollowModal={() => {
            setSelectedPartner(null);
            setShowAllPartners(true);
          }}
          onSelectNav={handleSelectNav}
          onSelectPartner={(partner) => {
            setShowAllPartners(false);
            setSelectedPartner(partner);
          }}
        />
      </main>

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <ProductQuickViewModal
        key={quickViewProduct?.id ?? 'closed'}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={(mode) => setAuthMode(mode)}
        onSuccess={(user) => {
          setCurrentUser(user);
          localStorage.setItem('luxaura_user', JSON.stringify(user));
          showToast(`Welcome, ${user.name}`);
        }}
      />

      <BrandStoryModal
        isOpen={isStoryModalOpen}
        onClose={() => setIsStoryModalOpen(false)}
        onExploreShop={() => handleSelectNav('shop')}
      />

      <PartnerChannelModal
        partner={selectedPartner}
        showAllChannels={showAllPartners}
        onClose={() => {
          setSelectedPartner(null);
          setShowAllPartners(false);
        }}
      />

      {/* Non-intrusive bottom toast */}
      {toastMessage ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#1A334B] px-5 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          <i className="ri-check-line text-sm text-[#FCE8B2]" aria-hidden="true" />
          <span className="whitespace-nowrap">{toastMessage}</span>
        </div>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <LuxauraStorefrontContent />
    </SmoothScrollProvider>
  );
}
