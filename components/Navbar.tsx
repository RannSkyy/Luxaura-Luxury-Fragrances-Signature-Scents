'use client';

import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {useSmoothScroll} from './SmoothScrollProvider';

export type NavSectionKey = 'home' | 'shop' | 'best-sellers' | 'sale' | 'collections';

interface NavbarProps {
  activeNav: NavSectionKey;
  cartCount: number;
  currentUser: {name: string; email: string} | null;
  onSelectNav: (key: NavSectionKey) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onLogout: () => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: Array<{key: NavSectionKey; label: string}> = [
  {key: 'home', label: 'Home'},
  {key: 'shop', label: 'Shop'},
  {key: 'best-sellers', label: 'Best Sellers'},
  {key: 'sale', label: 'Sale'},
  {key: 'collections', label: 'Collections'},
];

export default function Navbar({
  activeNav,
  cartCount,
  currentUser,
  onSelectNav,
  onOpenAuth,
  onLogout,
  onOpenCart,
}: NavbarProps) {
  const {scrollToTop} = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (key: NavSectionKey) => {
    setMobileOpen(false);
    onSelectNav(key);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#E5EAF0] bg-[#FFFFFF]/95 backdrop-blur-md shadow-[0_2px_18px_rgba(26,51,75,0.06)]'
          : 'border-b border-transparent bg-[#F7F9FB]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            scrollToTop();
            onSelectNav('home');
          }}
          className="font-serif text-xl font-medium tracking-tight text-[#161B22] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A334B]"
        >
          Luxaura
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavClick(item.key)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A334B] ${
                  isActive
                    ? 'font-semibold text-[#161B22]'
                    : 'font-normal text-[#5A6577] hover:text-[#161B22]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1A334B]"
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Auth & Cart Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {currentUser ? (
            <div className="hidden sm:flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A334B] whitespace-nowrap">
                <i className="ri-user-3-line text-sm" aria-hidden="true" />
                {currentUser.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full border border-[#D4DCE4] bg-white px-4 py-1.5 text-xs font-medium text-[#161B22] hover:border-[#1A334B] cursor-pointer whitespace-nowrap transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="rounded-full border border-[#D4DCE4] bg-white px-5 py-2 text-xs font-medium text-[#161B22] hover:border-[#1A334B] hover:bg-[#F7F9FB] cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A334B]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="rounded-full bg-[#1A334B] px-5 py-2 text-xs font-medium text-white hover:bg-[#122538] cursor-pointer whitespace-nowrap transition-colors shadow-[0_4px_12px_rgba(26,51,75,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A334B]"
              >
                Sign up
              </button>
            </div>
          )}

          {/* Shopping Cart Drawer Trigger */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAF0] bg-white text-[#161B22] hover:border-[#1A334B] hover:text-[#1A334B] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A334B]"
          >
            <i className="ri-shopping-bag-3-line text-lg" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="tabular-nums absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1A334B] px-1 text-[11px] font-semibold text-white">
                {cartCount}
              </span>
            ) : null}
          </button>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAF0] bg-white text-[#161B22] md:hidden cursor-pointer hover:border-[#1A334B] transition-colors"
          >
            <i className={mobileOpen ? 'ri-close-line text-xl' : 'ri-menu-3-line text-xl'} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div className="border-t border-[#E5EAF0] bg-white px-4 py-4 md:hidden shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item.key)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#1A334B] font-medium text-white'
                      : 'text-[#161B22] hover:bg-[#F7F9FB]'
                  }`}
                >
                  <span>{item.label}</span>
                  <i className="ri-arrow-right-s-line text-base opacity-70" aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center gap-2.5 border-t border-[#E5EAF0] pt-4 sm:hidden">
            {currentUser ? (
              <div className="flex w-full items-center justify-between">
                <span className="text-xs font-medium text-[#1A334B]">
                  Signed in as {currentUser.name}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    setMobileOpen(false);
                  }}
                  className="rounded-full border border-[#D4DCE4] px-4 py-2 text-xs font-medium text-[#161B22]"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('login');
                  }}
                  className="flex-1 rounded-full border border-[#D4DCE4] bg-white py-2.5 text-xs font-medium text-[#161B22]"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="flex-1 rounded-full bg-[#1A334B] py-2.5 text-xs font-medium text-white"
                >
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
