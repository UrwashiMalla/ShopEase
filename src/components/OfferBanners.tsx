import React from 'react';
import { ArrowRight } from 'lucide-react';
import { OFFER_BANNERS } from '../data/catalog';
import { useShop } from '../context/ShopContext';

export const OfferBanners: React.FC = () => {
  const { jumpToSection } = useShop();

  return (
    <section
      id="offers-section"
      aria-labelledby="offers-heading"
      className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6"
    >
      <div className="mb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
          Curated Combos
        </p>
        <h2
          id="offers-heading"
          className="mt-0.5 font-display text-2xl font-bold text-[#29252F] sm:text-[1.75rem]"
        >
          Handpicked Offers
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {OFFER_BANNERS.map((banner) => (
          <article
            key={banner.id}
            className={`group flex flex-col justify-between rounded-2xl border border-white/10 p-6 transition-transform duration-200 hover:-translate-y-0.5 ${banner.gradient}`}
          >
            <div>
              <span className="inline-block rounded-md bg-[#FFD43B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#29252F]">
                {banner.tag}
              </span>
              <h3 className={`mt-3 font-display text-xl font-bold leading-snug ${banner.textColor}`}>
                {banner.title}
              </h3>
              <p className={`mt-1.5 text-xs leading-relaxed opacity-85 ${banner.textColor}`}>
                {banner.subtitle}
              </p>
            </div>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => jumpToSection('best-sellers', banner.category)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${banner.buttonBg}`}
              >
                {banner.cta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
