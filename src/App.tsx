import React, { Suspense, lazy } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { PROMO_CARDS } from './data/catalog';
import { Header } from './components/Header';
import { PromoCarousel } from './components/PromoCarousel';
import { DepartmentGrid } from './components/DepartmentGrid';
import { DealsSection } from './components/DealsSection';
import { OfferBanners } from './components/OfferBanners';
import { DepartmentCollections } from './components/DepartmentCollections';
import { ProductCatalog } from './components/ProductCatalog';
import { TrustStrip } from './components/TrustStrip';
import { Footer } from './components/Footer';
import { FloatingCartBar } from './components/FloatingCartBar';
import { ToastContainer } from './components/Toast';

// Code-split drawers & modals so initial bundle stays lightweight
const CartDrawer = lazy(() => import('./components/CartDrawer'));
const WishlistDrawer = lazy(() => import('./components/WishlistDrawer'));
const LocationModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.LocationModal }))
);
const AccountModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.AccountModal }))
);
const QuickViewModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.QuickViewModal }))
);

/**
 * Mobile-only continuous dynamic backdrop spanning seamlessly behind both
 * the Header and the Hero Promotional Carousel, synchronized directly with
 * the active carousel slide via GPU-accelerated opacity crossfade.
 */
const MobileBlendedBackdrop: React.FC = () => {
  const { activePromoIndex } = useShop();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden md:hidden"
    >
      {PROMO_CARDS.map((card, idx) => (
        <div
          key={`m-bg-${card.id}`}
          style={{ background: card.mobileBackdropGradient }}
          className={`mobile-blend-layer absolute inset-0 ${
            idx === activePromoIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
};

const LazyOverlays: React.FC = () => {
  const { isCartOpen, isWishlistOpen, isLocationOpen, isAccountOpen, quickViewProduct } = useShop();

  return (
    <Suspense fallback={null}>
      {isCartOpen && <CartDrawer />}
      {isWishlistOpen && <WishlistDrawer />}
      {isLocationOpen && <LocationModal />}
      {isAccountOpen && <AccountModal />}
      {quickViewProduct && <QuickViewModal />}
    </Suspense>
  );
};

export function App() {
  return (
    <ShopProvider>
      <div className="min-h-screen w-full overflow-x-clip bg-[#FFFDF7] text-[#29252F]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-accent-dark focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#FFD43B]"
        >
          Skip to main content
        </a>

        {/* Fixed Header persists across the entire website */}
        <Header />

        {/* Unified Mobile Blended Gradient Backdrop behind Fixed Header + Hero Carousel */}
        <div className="relative pt-[172px] sm:pt-[176px] md:pt-[126px]">
          <MobileBlendedBackdrop />
          <PromoCarousel />
        </div>

        <main id="main-content">
          {/* 18-Department Grid (clicking scrolls directly to products) */}
          <DepartmentGrid />

          {/* Today's Lightning Deals */}
          <DealsSection />

          {/* Mid-page Offer Banners */}
          <OfferBanners />

          {/* Separate Product Collections for Major Departments */}
          <DepartmentCollections />

          {/* Complete Multi-Category Filterable Catalog */}
          <ProductCatalog />

          {/* Trust Signals & Newsletter Signup */}
          <TrustStrip />
        </main>

        <Footer />
        <FloatingCartBar />
        <LazyOverlays />
        <ToastContainer />
      </div>
    </ShopProvider>
  );
}

export default App;
