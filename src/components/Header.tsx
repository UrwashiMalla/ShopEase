import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { PRODUCTS, PROMO_CARDS, formatINR, type NavSection } from '../data/catalog';
import { useShop } from '../context/ShopContext';
import { Logo } from './Logo';

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'categories', label: 'All Categories' },
  { id: 'deals', label: "Today's Deals" },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'best-sellers', label: 'Best Sellers' },
  { id: 'offers', label: 'Offers' },
];

export const Header: React.FC = () => {
  const {
    location,
    cartCount,
    wishlist,
    user,
    activeNav,
    activePromoIndex,
    searchQuery,
    setSearchQuery,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsLocationOpen,
    setIsAccountOpen,
    setQuickViewProduct,
    jumpToSection,
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Match header polarity to active banner at top of page; revert to original header on scroll
  const activeSlide = PROMO_CARDS[activePromoIndex];
  const isDarkBanner = !scrolled && Boolean(activeSlide?.isDark);
  const isDarkMobile = isDarkBanner;

  // CSS variables used exclusively inside @media (min-width: 768px) for solid flat desktop header tinting
  const desktopHeaderVars = !scrolled
    ? ({
        '--hdr-ann-bg': activeSlide.desktopAnnouncementBg,
        '--hdr-main-bg': activeSlide.desktopHeaderBg,
        '--hdr-nav-bg': activeSlide.desktopNavBg,
        '--hdr-border': activeSlide.desktopBorder,
      } as React.CSSProperties)
    : ({
        '--hdr-ann-bg': 'var(--accent-dark)',
        '--hdr-main-bg': '#FFFDF7',
        '--hdr-nav-bg': '#FFFFFF',
        '--hdr-border': '#EAE6F0',
      } as React.CSSProperties);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    jumpToSection('best-sellers', 'all');
  };

  return (
    <header
      style={desktopHeaderVars}
      className={`fixed left-0 right-0 top-0 z-40 w-full transition-[background-color,box-shadow] duration-300 md:bg-transparent md:shadow-[0_1px_0_rgba(0,0,0,0.06)] ${
        scrolled
          ? 'bg-[#FFFDF7]/95 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      {/* Slim announcement strip (blended at top on mobile, solid banner-matched on desktop, reverts on scroll) */}
      <div
        className={`desktop-hdr-announcement transition-colors duration-500 md:text-white ${
          scrolled
            ? 'bg-accent-dark text-white'
            : isDarkMobile
              ? 'bg-black/15 text-white'
              : 'bg-black/5 text-[#29252F]'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-1 text-[10.5px] font-medium sm:px-6 sm:text-[11px]">
          <span className="truncate">
            Free delivery on orders ₹499+ · Code{' '}
            <strong
              className={`font-bold transition-colors duration-700 md:text-[#FFD43B] ${
                isDarkMobile ? 'text-[#FFD43B]' : 'text-accent-dark'
              }`}
            >
              EASE10
            </strong>{' '}
            for 10% OFF
          </span>
          <span className="hidden shrink-0 text-[#FFD43B] md:inline">
            Festive Deals Live Now
          </span>
        </div>
      </div>

      {/* Main header (blended on mobile, solid flat theme color on desktop at top, original warm white on scroll) */}
      <div
        className={`desktop-hdr-main transition-colors duration-300 ${
          scrolled ? 'border-b border-[#EAE6F0] bg-[#FFFDF7]' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-3 py-2 sm:px-6">
          <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 lg:hidden ${
                isDarkMobile
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#29252F] hover:bg-black/10'
              }`}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* Logo (single instance per breakpoint — wrapper controls visibility!) + subtle location */}
            <div className="flex min-w-0 shrink-0 flex-col items-start">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  jumpToSection('home', 'all');
                }}
                className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label="Shop Ease Home"
              >
                <span className="hidden md:inline-flex">
                  <Logo onDark={isDarkBanner} />
                </span>
                <span className="hidden sm:inline-flex md:hidden">
                  <Logo onDark={isDarkMobile} />
                </span>
                <span className="inline-flex sm:hidden">
                  <Logo compact onDark={isDarkMobile} />
                </span>
              </button>

              {/* Subtle unobtrusive delivery location underneath logo (tablet & desktop) */}
              <button
                type="button"
                onClick={() => setIsLocationOpen(true)}
                className={`mt-0.5 hidden items-center gap-1 text-[10.5px] font-medium transition-colors duration-500 sm:flex ${
                  isDarkBanner
                    ? 'text-white/90 hover:text-white'
                    : 'text-[#29252F]/75 hover:text-accent-dark'
                }`}
                aria-label={`Change delivery location, currently ${location.area}, ${location.city}`}
              >
                <MapPin
                  className={`h-3 w-3 shrink-0 transition-colors duration-500 ${
                    isDarkBanner ? 'text-[#FFD43B]' : 'text-accent-dark'
                  }`}
                  aria-hidden="true"
                />
                <span className="max-w-[175px] truncate">
                  {location.eta} · {location.area}
                </span>
                <ChevronDown className="h-3 w-3 shrink-0" aria-hidden="true" />
              </button>
            </div>

            {/* Prominent Search Bar (tablet & desktop — unchanged) */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative hidden flex-1 md:block"
              role="search"
              aria-label="Search products"
            >
              <div
                className={`flex items-center overflow-hidden rounded-full border transition-colors duration-500 focus-within:border-accent focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FFD43B]/60 ${
                  isDarkBanner
                    ? 'border-white/30 bg-white'
                    : 'border-[#E6E2EE] bg-[#F4F2F7]'
                }`}
              >
                <label htmlFor="desktop-search" className="sr-only">
                  Search for groceries, electronics, fashion, baby care and more
                </label>
                <span className="pl-4 text-accent">
                  <Search className="h-4 w-4" aria-hidden="true" />
                </span>
                <input
                  id="desktop-search"
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder='Search "atta", "diapers", "lipstick", "headphones"...'
                  className="w-full bg-transparent px-3 py-2 text-[13.5px] font-medium text-[#29252F] placeholder:text-[#29252F]/45 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                    className="mr-1 rounded-full p-1 text-[#29252F]/50 hover:text-[#29252F]"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="m-1 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-accent-dark"
                >
                  Search
                </button>
              </div>

              {/* Live Search Suggestions Dropdown */}
              {searchFocused && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-[#E6E2EE] bg-white shadow-xl">
                  <ul role="listbox">
                    {suggestions.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setSearchFocused(false);
                            setQuickViewProduct(item);
                          }}
                          className="flex w-full items-center gap-3 px-4 py-2 text-left transition hover:bg-[#F4F2F7]"
                        >
                          <img
                            src={item.image}
                            alt=""
                            width={36}
                            height={36}
                            className="h-9 w-9 rounded-lg bg-[#F4F2F7] object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#29252F]">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#29252F]/55">{item.unit}</p>
                          </div>
                          <span className="text-sm font-bold text-accent-dark">
                            {formatINR(item.price)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </form>

            {/* Simple Minimal Right Icons (adaptive on both mobile & desktop at top, original on scroll) */}
            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 md:ml-0">
              <button
                type="button"
                onClick={() => setIsAccountOpen(true)}
                className={`inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-full transition-colors duration-500 sm:w-auto sm:px-2.5 ${
                  isDarkBanner
                    ? 'text-white hover:bg-white/15'
                    : 'text-[#29252F] hover:bg-black/10 md:hover:bg-[#F4F2F7] md:hover:text-accent'
                }`}
                aria-label={user ? `My Account (${user.name})` : 'Login or My Account'}
              >
                <User className="h-[19px] w-[19px]" aria-hidden="true" />
                <span className="hidden text-xs font-semibold lg:inline">
                  {user ? user.name.split(' ')[0] : 'Account'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsWishlistOpen(true)}
                className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-500 ${
                  isDarkBanner
                    ? 'text-white hover:bg-white/15'
                    : 'text-[#29252F] hover:bg-black/10 md:hover:bg-[#F4F2F7] md:hover:text-accent'
                }`}
                aria-label={`Open wishlist (${wishlist.length} items)`}
              >
                <Heart className="h-[19px] w-[19px]" aria-hidden="true" />
                {wishlist.length > 0 && (
                  <span
                    className={`absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-extrabold ${
                      isDarkBanner
                        ? 'bg-[#FFD43B] text-[#29252F]'
                        : 'bg-accent text-white'
                    }`}
                  >
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className={`relative inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-2 transition-colors duration-500 sm:px-2.5 ${
                  isDarkBanner
                    ? 'text-white hover:bg-white/15'
                    : 'text-accent-dark hover:bg-black/10 md:hover:bg-[#F4F2F7]'
                }`}
                aria-label={`Open shopping cart (${cartCount} items)`}
              >
                <span className="relative flex items-center justify-center">
                  <ShoppingBag className="h-[19px] w-[19px]" aria-hidden="true" />
                  <span
                    data-testid="cart-badge"
                    className="absolute -right-2 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FFD43B] px-1 text-[9.5px] font-extrabold text-[#29252F] ring-2 ring-white"
                  >
                    {cartCount}
                  </span>
                </span>
                <span
                  className={`hidden text-xs font-semibold md:inline ${
                    isDarkBanner ? 'text-white' : 'text-[#29252F]'
                  }`}
                >
                  Cart
                </span>
              </button>
            </div>
          </div>

          {/* Mobile compact location row directly beneath logo */}
          <button
            type="button"
            onClick={() => setIsLocationOpen(true)}
            className={`mt-1 flex items-center gap-1 text-[10.5px] font-medium transition-colors duration-500 sm:hidden ${
              isDarkMobile ? 'text-white/95' : 'text-[#29252F]/75'
            }`}
            aria-label={`Change delivery location, currently ${location.area}, ${location.city}`}
          >
            <MapPin
              className={`h-3 w-3 shrink-0 transition-colors duration-500 ${
                isDarkMobile ? 'text-[#FFD43B]' : 'text-accent-dark'
              }`}
              aria-hidden="true"
            />
            <span className="max-w-[290px] truncate">
              {location.eta} · {location.area}, {location.city}
            </span>
            <ChevronDown className="h-3 w-3 shrink-0" aria-hidden="true" />
          </button>

          {/* Mobile crisp white search bar */}
          <form onSubmit={handleSearchSubmit} role="search" className="relative mt-2 md:hidden">
            <label htmlFor="mobile-search" className="sr-only">
              Search products
            </label>
            <div className="flex items-center rounded-full border border-white/60 bg-white px-3 py-1.5 shadow-sm focus-within:ring-2 focus-within:ring-[#FFD43B]">
              <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <input
                id="mobile-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search groceries, gifts, gadgets..."
                className="w-full bg-transparent px-2.5 text-[13px] font-medium text-[#29252F] placeholder:text-[#29252F]/45 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear mobile search"
                  className="p-0.5 text-[#29252F]/50"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Slim Navigation Bar (matches solid active banner color on desktop at top, original white on scroll) */}
      <nav
        aria-label="Primary categories"
        className={`desktop-hdr-nav border-b transition-colors duration-500 ${
          scrolled
            ? 'border-[#EAE6F0] bg-white'
            : isDarkBanner
              ? 'border-white/15 bg-black/10'
              : 'border-black/5 bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center px-3 sm:px-6">
          <ul className="no-scrollbar flex items-center gap-5 overflow-x-auto sm:gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <li key={item.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => jumpToSection(item.id)}
                    className={`relative py-2 text-[12.5px] font-semibold transition-colors duration-500 sm:text-[13px] ${
                      isActive
                        ? isDarkBanner
                          ? 'text-[#FFD43B] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[#FFD43B]'
                          : 'text-accent-dark after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[#FFD43B]'
                        : isDarkBanner
                          ? 'text-white/90 hover:text-white'
                          : 'text-[#29252F]/80 hover:text-accent-dark'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile slide-down menu drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[#EAE6F0] bg-white px-4 py-3 shadow-md lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  jumpToSection(item.id);
                }}
                className={`rounded-xl px-3.5 py-2 text-left text-[13px] font-semibold transition ${
                  activeNav === item.id
                    ? 'bg-[#F4F2F7] text-accent'
                    : 'text-[#29252F] hover:bg-[#F4F2F7]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
