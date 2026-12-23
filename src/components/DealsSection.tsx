import React, { useEffect, useMemo, useState } from 'react';
import { Timer } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ProductCard } from './ProductCard';

export const DealsSection: React.FC = () => {
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 27 * 60 + 49);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 6 * 3600));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const deals = useMemo(() => PRODUCTS.filter((p) => p.isDeal).slice(0, 4), []);

  const hh = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mm = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section
      id="deals-section"
      aria-labelledby="deals-heading"
      className="border-y border-[#EAE6F0] bg-white py-12"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              Limited Time
            </p>
            <h2
              id="deals-heading"
              className="mt-0.5 font-display text-2xl font-bold text-[#29252F] sm:text-[1.75rem]"
            >
              Today&apos;s Deals
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-2 rounded-xl border border-[#EAE6F0] bg-[#F4F2F7] px-3.5 py-2"
            aria-label={`Deals refresh in ${hh} hours ${mm} minutes ${ss} seconds`}
          >
            <Timer className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="text-xs font-medium text-[#29252F]/70">Ends in</span>
            <div className="flex items-center gap-1 font-display text-sm font-bold text-accent-dark">
              <span className="rounded-md bg-[#FFD43B] px-1.5 py-0.5 text-[#29252F]">{hh}</span>
              <span>:</span>
              <span className="rounded-md bg-[#FFD43B] px-1.5 py-0.5 text-[#29252F]">{mm}</span>
              <span>:</span>
              <span className="rounded-md bg-[#FFD43B] px-1.5 py-0.5 text-[#29252F]">{ss}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {deals.map((product) => (
            <ProductCard key={product.id} product={product} showStockBar />
          ))}
        </div>
      </div>
    </section>
  );
};
