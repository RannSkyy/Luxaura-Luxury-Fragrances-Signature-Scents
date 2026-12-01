'use client';

import {useState} from 'react';
import Image from 'next/image';
import {
  PARTNER_CHANNELS,
  type FragranceProduct,
  type PartnerChannel,
} from '@/lib/fragrances';

export interface CartItem {
  product: FragranceProduct;
  quantity: number;
  selectedVolume: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, volume: number, delta: number) => void;
  onRemoveItem: (productId: string, volume: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const multiplier = item.selectedVolume === 100 && item.product.volumeMl !== 100 ? 1.35 : 1;
    const unitPrice = Math.round(item.product.price * multiplier);
    return sum + unitPrice * item.quantity;
  }, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !shippingAddress.trim()) {
      setCheckoutError('Please enter recipient name and delivery address.');
      return;
    }
    setCheckoutError('');
    const code = `LUX-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(code);
    onClearCart();
  };

  const handleClose = () => {
    setCheckoutMode(false);
    setOrderNumber(null);
    setCheckoutError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#161B22]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5EAF0] px-6 py-4">
          <div className="flex items-center gap-2">
            <i className="ri-shopping-bag-3-line text-lg text-[#1A334B]" aria-hidden="true" />
            <h3 className="font-serif text-lg font-semibold text-[#161B22]">
              Your Shopping Bag
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5A6577] hover:bg-[#F7F9FB] hover:text-[#161B22] cursor-pointer"
          >
            <i className="ri-close-line text-xl" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderNumber ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1A334B] text-white">
                <i className="ri-check-line text-2xl" aria-hidden="true" />
              </div>
              <h4 className="mt-4 font-serif text-2xl font-medium text-[#161B22]">
                Order #{orderNumber} Confirmed
              </h4>
              <p className="mt-2 max-w-xs text-sm text-[#5A6577]">
                Preparing your Luxaura fragrances for{' '}
                <span className="font-semibold text-[#161B22]">{customerName}</span>.
                Complimentary discovery vials included.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-full bg-[#1A334B] px-7 py-2.5 text-xs font-medium text-white hover:bg-[#122538] cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <i className="ri-shopping-bag-line text-4xl text-[#B4C0CE]" aria-hidden="true" />
              <p className="mt-3 font-serif text-lg font-medium text-[#161B22]">
                Your bag is currently empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#5A6577]">
                Explore our Best Sellers or Shop catalog to add a signature Eau de Parfum.
              </p>
            </div>
          ) : checkoutMode ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <button
                type="button"
                onClick={() => setCheckoutMode(false)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#5A6577] hover:text-[#161B22] cursor-pointer"
              >
                <i className="ri-arrow-left-line text-sm" aria-hidden="true" />
                <span>Back to bag items</span>
              </button>
              <h4 className="font-serif text-xl font-medium text-[#161B22]">
                Delivery Details
              </h4>
              <div>
                <label className="block text-xs font-semibold text-[#161B22]">
                  Recipient Full Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nadia Kusuma"
                  className="mt-1.5 w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2.5 text-sm focus:border-[#1A334B] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#161B22]">
                  Delivery Address &amp; Postal Code
                </label>
                <textarea
                  rows={3}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Jl. Kemang Raya No. 18, Jakarta Selatan 12730"
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#DCE4ED] px-3.5 py-2.5 text-sm focus:border-[#1A334B] focus:outline-none"
                />
              </div>
              {checkoutError ? (
                <p className="text-xs font-medium text-red-600">{checkoutError}</p>
              ) : null}
            </form>
          ) : (
            <ul className="divide-y divide-[#EDF1F5]">
              {items.map((item) => {
                const multiplier =
                  item.selectedVolume === 100 && item.product.volumeMl !== 100 ? 1.35 : 1;
                const unitPrice = Math.round(item.product.price * multiplier);

                return (
                  <li
                    key={`${item.product.id}-${item.selectedVolume}`}
                    className="flex items-center gap-4 py-4"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#EDF1F5] bg-[#F8FAFC]">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="64px"
                        referrerPolicy="no-referrer"
                        className="object-contain p-1.5"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-sm font-semibold text-[#161B22]">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-[#5A6577]">
                        {item.selectedVolume}ml · ${unitPrice}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.selectedVolume, -1)
                          }
                          aria-label="Decrease quantity"
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#D4DCE4] text-xs hover:border-[#1A334B] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="tabular-nums text-xs font-semibold text-[#161B22]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.selectedVolume, 1)
                          }
                          aria-label="Increase quantity"
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#D4DCE4] text-xs hover:border-[#1A334B] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="tabular-nums text-sm font-bold text-[#161B22]">
                        ${unitPrice * item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(item.product.id, item.selectedVolume)
                        }
                        aria-label={`Remove ${item.product.name}`}
                        className="text-xs text-[#8C98A8] hover:text-red-600 cursor-pointer"
                      >
                        <i className="ri-delete-bin-line text-sm" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && !orderNumber ? (
          <div className="border-t border-[#E5EAF0] bg-[#FAFBFC] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5A6577]">Subtotal</span>
              <span className="tabular-nums text-base font-bold text-[#161B22]">
                ${subtotal}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#6B7789]">
              Complimentary insured express shipping on all orders over $120.
            </p>

            {checkoutMode ? (
              <button
                type="submit"
                form="checkout-form"
                className="mt-4 w-full rounded-full bg-[#1A334B] py-3 text-xs font-semibold text-white hover:bg-[#122538] cursor-pointer transition-colors"
              >
                Place Order (${subtotal})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutMode(true)}
                className="mt-4 w-full rounded-full bg-[#1A334B] py-3 text-xs font-semibold text-white hover:bg-[#122538] cursor-pointer transition-colors"
              >
                Proceed to Checkout
              </button>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface ProductQuickViewModalProps {
  product: FragranceProduct | null;
  onClose: () => void;
  onAddToCart: (product: FragranceProduct, volumeMl: number) => void;
}

export function ProductQuickViewModal({
  product,
  onClose,
  onAddToCart,
}: ProductQuickViewModalProps) {
  const [selectedVol, setSelectedVol] = useState<number>(product?.volumeMl ?? 75);

  if (!product) return null;

  const activeVolume =
    selectedVol === 50 || selectedVol === 100 ? selectedVol : product.volumeMl;
  const priceMultiplier = activeVolume === 100 && product.volumeMl !== 100 ? 1.35 : 1;
  const displayPrice = Math.round(product.price * priceMultiplier);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161B22]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} fragrance details`}
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product modal"
          className="absolute right-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#161B22] shadow-xs hover:bg-[#F7F9FB] cursor-pointer"
        >
          <i className="ri-close-line text-lg" aria-hidden="true" />
        </button>

        <div className="relative flex aspect-square items-center justify-center bg-[#F7F9FB] p-6">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 340px"
            referrerPolicy="no-referrer"
            className="object-contain p-6"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="text-xs font-medium text-[#5A6577]">
              {product.collectionTag} · {product.category} · {product.occasion}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#161B22]">
              {product.name}
            </h3>
            <p className="tabular-nums mt-1 text-lg font-bold text-[#1A334B]">
              ${displayPrice}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#5A6577] sm:text-sm">
              {product.description}
            </p>

            <div className="mt-5 space-y-2 border-t border-[#EDF1F5] pt-4 text-xs">
              <div className="flex justify-between gap-3">
                <span className="font-semibold text-[#161B22]">Top Notes</span>
                <span className="text-right text-[#5A6577]">{product.topNotes}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="font-semibold text-[#161B22]">Heart Notes</span>
                <span className="text-right text-[#5A6577]">{product.heartNotes}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="font-semibold text-[#161B22]">Base Notes</span>
                <span className="text-right text-[#5A6577]">{product.baseNotes}</span>
              </div>
            </div>

            <div className="mt-5">
              <span className="block text-xs font-semibold text-[#161B22]">Bottle Size</span>
              <div className="mt-2 flex items-center gap-2">
                {[50, 100].map((vol) => (
                  <button
                    key={vol}
                    type="button"
                    onClick={() => setSelectedVol(vol)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                      activeVolume === vol
                        ? 'border-[#1A334B] bg-[#1A334B] text-white'
                        : 'border-[#DCE4ED] bg-white text-[#161B22] hover:border-[#1A334B]'
                    }`}
                  >
                    {vol} ml
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product, activeVolume);
              onClose();
            }}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1A334B] py-3 text-xs font-semibold text-white hover:bg-[#122538] cursor-pointer transition-colors"
          >
            <i className="ri-shopping-bag-3-line text-base" aria-hidden="true" />
            <span>Add to Bag — ${displayPrice}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface AuthModalProps {
  mode: 'login' | 'signup' | null;
  onClose: () => void;
  onSuccess: (user: {name: string; email: string}) => void;
  onSwitchMode: (mode: 'login' | 'signup') => void;
}

export function AuthModal({mode, onClose, onSuccess, onSwitchMode}: AuthModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!mode) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || (mode === 'signup' && !name.trim())) {
      setError('Please complete all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    const displayName =
      mode === 'signup' ? name.trim() : email.split('@')[0] || 'Luxaura Member';
    onSuccess({name: displayName, email: email.trim()});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161B22]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'login' ? 'Sign in to Luxaura' : 'Create Luxaura account'}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5A6577] hover:bg-[#F7F9FB] cursor-pointer"
        >
          <i className="ri-close-line text-lg" aria-hidden="true" />
        </button>

        <h3 className="font-serif text-2xl font-semibold text-[#161B22]">
          {mode === 'login' ? 'Welcome Back' : 'Join Luxaura Privé'}
        </h3>
        <p className="mt-1 text-xs text-[#5A6577]">
          {mode === 'login'
            ? 'Access your saved scents and private atelier releases.'
            : 'Receive complimentary sample sets and creator previews.'}
        </p>

        <div className="mt-5 flex rounded-full bg-[#F7F9FB] p-1">
          <button
            type="button"
            onClick={() => {
              setError('');
              onSwitchMode('login');
            }}
            className={`flex-1 rounded-full py-2 text-xs font-medium cursor-pointer transition-colors ${
              mode === 'login' ? 'bg-white text-[#161B22] shadow-xs' : 'text-[#5A6577]'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setError('');
              onSwitchMode('signup');
            }}
            className={`flex-1 rounded-full py-2 text-xs font-medium cursor-pointer transition-colors ${
              mode === 'signup' ? 'bg-white text-[#161B22] shadow-xs' : 'text-[#5A6577]'
            }`}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {mode === 'signup' ? (
            <div>
              <label className="block text-xs font-semibold text-[#161B22]">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sienna Kartika"
                className="mt-1 w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2.5 text-sm focus:border-[#1A334B] focus:outline-none"
              />
            </div>
          ) : null}

          <div>
            <label className="block text-xs font-semibold text-[#161B22]">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2.5 text-sm focus:border-[#1A334B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#161B22]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="mt-1 w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2.5 text-sm focus:border-[#1A334B] focus:outline-none"
            />
          </div>

          {error ? <p className="text-xs font-medium text-red-600">{error}</p> : null}

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-[#1A334B] py-3 text-xs font-semibold text-white hover:bg-[#122538] cursor-pointer transition-colors"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}

export function BrandStoryModal({
  isOpen,
  onClose,
  onExploreShop,
}: {
  isOpen: boolean;
  onClose: () => void;
  onExploreShop: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161B22]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Luxaura Atelier Craftsmanship"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl bg-[#1A334B] p-8 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close story modal"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
        >
          <i className="ri-close-line text-lg" aria-hidden="true" />
        </button>

        <p className="text-xs font-medium text-[#B8CADC]">Luxaura Atelier Notes</p>
        <h3 className="mt-2 font-serif text-3xl font-semibold">
          Slow Maceration &amp; Botanical Purity
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-[#D7E2EE]">
          Every Luxaura composition rests in cool ceramic amphorae for six weeks before
          hand-bottling. By pairing sustainably harvested Damask rose, Calabrian bergamot,
          and Madagascar vanilla with high-concentration 22% Eau de Parfum oils, each scent
          evolves cleanly on skin from dawn through midnight.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/15 pt-5 text-center">
          <div>
            <p className="tabular-nums font-serif text-xl font-semibold">22%</p>
            <p className="mt-0.5 text-[11px] text-[#C4D3E3]">Extrait Concentration</p>
          </div>
          <div>
            <p className="tabular-nums font-serif text-xl font-semibold">42 Days</p>
            <p className="mt-0.5 text-[11px] text-[#C4D3E3]">Cold Maceration</p>
          </div>
          <div>
            <p className="tabular-nums font-serif text-xl font-semibold">10–12h</p>
            <p className="mt-0.5 text-[11px] text-[#C4D3E3]">Skin Longevity</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onExploreShop();
          }}
          className="mt-7 w-full rounded-full bg-white py-3 text-xs font-semibold text-[#1A334B] hover:bg-[#EAF0F6] cursor-pointer"
        >
          Browse Full Collection
        </button>
      </div>
    </div>
  );
}

export function PartnerChannelModal({
  partner,
  showAllChannels,
  onClose,
}: {
  partner: PartnerChannel | null;
  showAllChannels: boolean;
  onClose: () => void;
}) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!partner && !showAllChannels) return null;

  const list = partner ? [partner] : PARTNER_CHANNELS;

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161B22]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Official Partner and Creator Channels"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close partner modal"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5A6577] hover:bg-[#F7F9FB] cursor-pointer"
        >
          <i className="ri-close-line text-lg" aria-hidden="true" />
        </button>

        <h3 className="font-serif text-2xl font-semibold text-[#161B22]">
          {partner ? `${partner.name} · ${partner.role}` : 'Follow Luxaura & Creator Partners'}
        </h3>
        <p className="mt-1 text-xs text-[#5A6577]">
          Exclusive community drops, creator layering guides, and official flagship offers.
        </p>

        <div className="mt-5 space-y-3">
          {list.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E5EAF0] bg-[#FAFBFC] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <i className={`${item.iconClass} text-xl text-[#1A334B]`} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#161B22]">{item.name}</p>
                    <p className="text-xs text-[#5A6577]">{item.handle}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyCode(item.promoCode)}
                  className="rounded-full border border-[#D4DCE4] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1A334B] hover:border-[#1A334B] cursor-pointer"
                >
                  {copiedCode === item.promoCode
                    ? 'Copied!'
                    : `Code: ${item.promoCode}`}
                </button>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#5A6577]">
                {item.creatorBenefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
