import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
} from 'lucide-react';
import { HERO_DEPARTMENTS, PROMO_CARDS, type HeroDeptItem, type PromoCard } from '../data/catalog';
import { useShop } from '../context/ShopContext';

const AUTO_ADVANCE_MS = 5000;
const TRANSITION_LOCK_MS = 920;

/**
 * Completely static department thumbnail inside Slide 1's Explore Departments card.
 * Subtle hover elevation only — never animates automatically.
 */
const HeroDeptTile: React.FC<{
  item: HeroDeptItem;
  onSelect: (id: string) => void;
}> = React.memo(({ item, onSelect }) => {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className="group flex flex-col items-center rounded-xl border border-[#EAE6F0] bg-white px-1 py-1.5 text-center transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-1.5 sm:py-2"
    >
      <div
        style={{ backgroundColor: item.pastel }}
        className="flex h-8 w-8 items-center justify-center rounded-lg p-1 sm:h-11 sm:w-11"
      >
        {!failed ? (
          <img
            src={item.image}
            alt={item.name}
            width={44}
            height={44}
            loading="eager"
            decoding="sync"
            onError={() => setFailed(true)}
            className="h-full w-full rounded-md object-contain"
          />
        ) : (
          <span className="text-sm leading-none sm:text-lg" aria-hidden="true">
            {item.emoji}
          </span>
        )}
      </div>

      <span className="mt-1 line-clamp-1 text-[9.5px] font-bold leading-tight text-[#29252F] sm:mt-1.5 sm:text-[11px]">
        {item.name}
      </span>

      <span className="mt-0.5 line-clamp-1 text-[8px] font-semibold leading-tight text-accent sm:text-[9.5px]">
        {item.promo}
      </span>
    </button>
  );
});

HeroDeptTile.displayName = 'HeroDeptTile';

const ExploreSlideContent: React.FC<{
  card: PromoCard;
  onShopAll: () => void;
  onDeals: () => void;
  onSelectDept: (id: string) => void;
}> = React.memo(({ card, onShopAll, onDeals, onSelectDept }) => {
  return (
    <div className="relative z-10 grid w-full grid-cols-1 items-center gap-3 px-3.5 py-3.5 sm:gap-4 sm:px-8 sm:py-6 lg:min-h-[410px] lg:grid-cols-12 lg:gap-6 lg:px-12 lg:py-5">
      {/* Left Copy Column with staggered crossfade */}
      <div className="flex flex-col items-start lg:col-span-6">
        <div className="morph-text morph-stagger-1 mb-1.5 flex items-center gap-2 sm:mb-2.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#43236F] px-2.5 py-0.5 text-[10px] font-extrabold text-[#FFD43B] shadow-sm sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px]">
            <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
            {card.eyebrow}
          </span>
        </div>

        <h1 className="morph-text morph-stagger-2 font-display text-[1.45rem] font-bold leading-[1.08] tracking-tight text-[#43236F] sm:text-3xl lg:text-[2.6rem]">
          {card.headline}
        </h1>

        <p className="morph-text morph-stagger-3 mt-1 max-w-lg text-xs font-bold text-[#3A1B66]/90 sm:mt-2 sm:text-[15px]">
          {card.subheading}
        </p>

        <p className="morph-text morph-stagger-3 mt-1 hidden max-w-md text-xs font-medium leading-relaxed text-[#29252F]/80 sm:block sm:text-[13px]">
          18 departments — groceries, electronics, fashion, baby care, beauty &amp; home essentials under one roof.
        </p>

        <div className="morph-text morph-stagger-4 mt-3 flex w-full flex-row items-center gap-2 sm:mt-5 sm:w-auto sm:flex-wrap sm:gap-3">
          <button
            type="button"
            onClick={onDeals}
            className="badge-shimmer group inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FFD43B] via-[#FFE066] to-[#F59F00] px-3 py-2 text-[11.5px] font-extrabold text-[#3A1B66] shadow-lg shadow-[#43236F]/25 ring-2 ring-white/85 transition duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:brightness-105 active:scale-95 sm:flex-none sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-[15px]"
          >
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#43236F] text-[#FFD43B] shadow-sm transition-transform duration-200 group-hover:scale-110 sm:h-6 sm:w-6">
              <Zap className="h-2.5 w-2.5 fill-[#FFD43B] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            </span>
            <span className="truncate">{card.secondaryCtaLabel ?? "Today's Super Deals"}</span>
            <ArrowRight
              className="hidden h-4 w-4 text-[#43236F] transition-transform duration-200 group-hover:translate-x-1 sm:inline"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onShopAll}
            className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border-2 border-[#43236F]/25 bg-white/95 px-3 py-2 text-[11px] font-extrabold text-[#43236F] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#43236F] hover:bg-white active:scale-95 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
          >
            <span className="sm:hidden">Departments</span>
            <span className="hidden sm:inline">{card.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Right Column: Prominent Clean White Explore Departments Card */}
      <div className="morph-media-wrap flex justify-center lg:col-span-6 lg:justify-end">
        <div className="morph-media w-full max-w-[445px] rounded-2xl border border-white/90 bg-white p-2.5 shadow-2xl shadow-[#43236F]/22 ring-1 ring-[#43236F]/10 sm:p-3.5">
          <div className="mb-1.5 flex items-center justify-between gap-2 px-0.5 sm:mb-2">
            <h2 className="font-display text-[13px] font-bold text-[#29252F] sm:text-base">
              Explore Departments
            </h2>
            <button
              type="button"
              onClick={onShopAll}
              className="text-[10.5px] font-bold text-accent hover:text-accent-dark sm:text-[11px]"
            >
              View All 18 →
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {HERO_DEPARTMENTS.map((dept) => (
              <HeroDeptTile key={dept.id} item={dept} onSelect={onSelectDept} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

ExploreSlideContent.displayName = 'ExploreSlideContent';

const StandardSlideContent: React.FC<{
  card: PromoCard;
  onCtaClick: (card: PromoCard) => void;
}> = React.memo(({ card, onCtaClick }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between md:grid md:grid-cols-12 md:items-center lg:min-h-[410px]">
      {/* Left Copy Column with Staggered Crossfade */}
      <div className="flex flex-col items-start justify-center p-4 pb-2 sm:p-8 sm:pb-4 md:col-span-6 md:pb-8 lg:px-12 lg:py-6">
        <div className="morph-text morph-stagger-1 mb-2 flex flex-wrap items-center gap-1.5 sm:mb-3 sm:gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-sm sm:px-3 sm:py-1 sm:text-[11px] ${card.accentPillClass}`}
          >
            <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
            {card.eyebrow}
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold sm:px-2.5 sm:text-[11px] ${
              card.isDark ? 'bg-white/15 text-white' : 'bg-white/80 text-accent-dark'
            }`}
          >
            {card.tag}
          </span>
        </div>

        {card.highlightBadge && (
          <div className="morph-text morph-stagger-2 mb-2 sm:mb-3">
            <span className="badge-shimmer inline-flex items-center rounded-xl bg-gradient-to-r from-[#FFD43B] to-[#FCC419] px-3 py-1 font-display text-sm font-bold tracking-wide text-[#241042] shadow-lg shadow-black/25 sm:rounded-2xl sm:px-4 sm:py-1.5 sm:text-xl">
              {card.highlightBadge}
            </span>
          </div>
        )}

        <h2
          className={`morph-text morph-stagger-3 font-display text-[1.45rem] font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.6rem] ${
            card.isDark ? 'text-white' : 'text-accent-dark'
          }`}
        >
          {card.headline}
        </h2>

        <p
          className={`morph-text morph-stagger-4 mt-1.5 max-w-md text-xs font-medium leading-relaxed sm:mt-3 sm:text-base ${
            card.isDark ? 'text-white/90' : 'text-[#26332D]/85'
          }`}
        >
          {card.subheading}
        </p>

        <div className="morph-text morph-stagger-5 mt-3 sm:mt-6">
          <button
            type="button"
            onClick={() => onCtaClick(card)}
            className={`group inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-extrabold transition duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-95 sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-[15px] ${card.ctaClass}`}
          >
            <span>{card.ctaLabel}</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#43236F] text-[#FFD43B] transition-transform duration-200 group-hover:translate-x-0.5 sm:h-6 sm:w-6">
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      {/* Right Artwork Column with subtle 3D RotateY & Scale morph */}
      <div className="morph-media-wrap flex w-full flex-1 items-center justify-center p-3 pt-1.5 sm:p-6 md:col-span-6 md:h-full md:p-6">
        <div className="morph-media relative aspect-[4/3] max-h-[210px] w-full max-w-[420px] overflow-hidden rounded-2xl shadow-2xl shadow-black/20 ring-1 ring-white/40 sm:max-h-[300px] sm:max-w-[460px] md:aspect-auto md:h-full md:max-h-[340px] md:max-w-none">
          {!imgFailed ? (
            <img
              src={card.image}
              alt={card.imageAlt}
              width={720}
              height={470}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-white/30 text-7xl" aria-hidden="true">
              {card.cardStyle === 'christmas'
                ? '🎄'
                : card.cardStyle === 'electronics'
                  ? '🎧'
                  : card.cardStyle === 'newyear'
                    ? '🎆'
                    : card.cardStyle === 'fashion'
                      ? '👗'
                      : card.cardStyle === 'appliances'
                        ? '🍳'
                        : '🥑'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

StandardSlideContent.displayName = 'StandardSlideContent';

export const PromoCarousel: React.FC = () => {
  const { jumpToSection, setSelectedCategory, setActivePromoIndex } = useShop();
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isHovered, setIsHovered] = useState(false);

  const lockRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const slideCount = PROMO_CARDS.length;

  const transitionTo = useCallback(
    (nextIdx: number, dir: 'next' | 'prev') => {
      if (lockRef.current || nextIdx === activeIndex) return;
      lockRef.current = true;
      setDirection(dir);
      setExitingIndex(activeIndex);
      setActiveIndex(nextIdx);
      setActivePromoIndex(nextIdx);

      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = window.setTimeout(() => {
        setExitingIndex(null);
        lockRef.current = false;
      }, TRANSITION_LOCK_MS);
    },
    [activeIndex, setActivePromoIndex]
  );

  const goNext = useCallback(() => {
    transitionTo((activeIndex + 1) % slideCount, 'next');
  }, [activeIndex, slideCount, transitionTo]);

  const goPrev = useCallback(() => {
    transitionTo((activeIndex - 1 + slideCount) % slideCount, 'prev');
  }, [activeIndex, slideCount, transitionTo]);

  const goTo = useCallback(
    (idx: number) => {
      if (idx === activeIndex) return;
      transitionTo(idx, idx > activeIndex ? 'next' : 'prev');
    },
    [activeIndex, transitionTo]
  );

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  // 5-second automatic advance, paused on hover/focus
  useEffect(() => {
    if (isHovered) return;
    const timer = window.setInterval(() => {
      goNext();
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isHovered, goNext]);

  const handleSelectDept = useCallback(
    (deptId: string) => {
      setSelectedCategory(deptId);
      document
        .getElementById('catalog-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [setSelectedCategory]
  );

  const handleShopAll = useCallback(() => {
    jumpToSection('categories', 'all');
  }, [jumpToSection]);

  const handleDeals = useCallback(() => {
    jumpToSection('deals');
  }, [jumpToSection]);

  const handleCardCta = useCallback(
    (card: PromoCard) => {
      if (card.targetCategory === 'festive') {
        jumpToSection('offers', 'festive');
        return;
      }
      setSelectedCategory(card.targetCategory);
      jumpToSection(card.targetSection ?? 'offers', card.targetCategory);
    },
    [jumpToSection, setSelectedCategory]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Shop Ease promotional highlights"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="relative overflow-hidden bg-transparent pb-3.5 pt-2 focus:outline-none sm:pb-6 sm:pt-5 md:bg-[#FFFDF7]"
    >
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* 3D Morphing Stage */}
        <div
          className={`morph-stage relative overflow-hidden rounded-3xl border border-[#E6E2EE] shadow-lg shadow-[#43236F]/12 ${
            direction === 'prev' ? 'dir-prev' : ''
          }`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {PROMO_CARDS.map((card, idx) => {
            const isActive = idx === activeIndex;
            const isExiting = idx === exitingIndex;
            return (
              <div
                key={card.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${slideCount}: ${card.eyebrow}`}
                aria-hidden={!isActive}
                className={`morph-slide overflow-hidden ${isActive ? 'is-active' : ''} ${
                  isExiting ? 'is-exiting' : ''
                }`}
              >
                {/* Animated crossfading gradient backdrop */}
                <div className={`morph-bg ${card.gradientClass}`} aria-hidden="true" />

                {card.cardStyle === 'explore' ? (
                  <ExploreSlideContent
                    card={card}
                    onShopAll={handleShopAll}
                    onDeals={handleDeals}
                    onSelectDept={handleSelectDept}
                  />
                ) : (
                  <StandardSlideContent card={card} onCtaClick={handleCardCta} />
                )}
              </div>
            );
          })}

          {/* Left Navigation Arrow (hidden on narrow mobile so it never overlaps text/cards) */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-3.5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-accent-dark/15 bg-white/90 text-accent-dark shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-accent-dark hover:text-[#FFD43B] sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right Navigation Arrow (hidden on narrow mobile so it never overlaps text/cards) */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-3.5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-accent-dark/15 bg-white/90 text-accent-dark shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-accent-dark hover:text-[#FFD43B] sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Clean Centered Progress Indicators (with mobile prev/next buttons beside dots) */}
        <div
          className="mt-3 flex items-center justify-center gap-2 sm:mt-3.5"
          role="tablist"
          aria-label="Choose promotional slide"
        >
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E6E2EE] bg-white text-accent-dark shadow-xs sm:hidden"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {PROMO_CARDS.map((card, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`dot-${card.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1}: ${card.eyebrow}`}
                onClick={() => goTo(idx)}
                className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-8 bg-accent-dark/20 sm:w-14'
                    : 'w-2 bg-accent-dark/25 hover:bg-accent-dark/50 sm:w-2.5'
                }`}
              >
                {isActive && (
                  <span
                    key={`prog-${activeIndex}`}
                    className={`carousel-dot-progress block h-full w-full rounded-full bg-accent-dark ${
                      isHovered ? 'is-paused' : ''
                    }`}
                  />
                )}
              </button>
            );
          })}
          <span className="ml-2 hidden text-xs font-bold text-accent-dark sm:inline">
            {PROMO_CARDS[activeIndex].eyebrow}
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E6E2EE] bg-white text-accent-dark shadow-xs sm:hidden"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
