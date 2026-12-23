import React, { useMemo, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  FEATURED_COLLECTIONS,
  PRODUCTS,
  type DepartmentCollection,
} from '../data/catalog';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';

const CollectionShelf: React.FC<{ collection: DepartmentCollection }> = React.memo(
  ({ collection }) => {
    const { jumpToSection } = useShop();
    const scrollerRef = useRef<HTMLDivElement>(null);

    const items = useMemo(
      () => PRODUCTS.filter((p) => p.category === collection.categoryId),
      [collection.categoryId]
    );

    const scrollByAmount = (dir: number) => {
      scrollerRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
    };

    if (items.length === 0) return null;

    return (
      <div className="rounded-2xl border border-[#EAE6F0] bg-white p-3.5 sm:rounded-3xl sm:p-6">
        {/* Clean Minimal Shelf Header */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-[#F4F2F7] pb-3.5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              {collection.eyebrow}
            </p>
            <h3 className="mt-0.5 font-display text-xl font-bold text-[#29252F]">
              {collection.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollByAmount(-1)}
                aria-label={`Scroll ${collection.title} left`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E2EE] bg-white text-[#29252F]/70 transition hover:border-accent hover:text-accent"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(1)}
                aria-label={`Scroll ${collection.title} right`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E2EE] bg-white text-[#29252F]/70 transition hover:border-accent hover:text-accent"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => jumpToSection('best-sellers', collection.categoryId)}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-accent transition hover:bg-[#F4F2F7]"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Cards */}
        <div
          ref={scrollerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1"
        >
          {items.map((product) => (
            <div
              key={product.id}
              className="w-[172px] shrink-0 snap-start sm:w-[240px] lg:w-[260px]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    );
  }
);

CollectionShelf.displayName = 'CollectionShelf';

export const DepartmentCollections: React.FC = () => {
  return (
    <section
      id="collections-section"
      aria-labelledby="collections-heading"
      className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6"
    >
      <div className="mb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
          Curated Aisles
        </p>
        <h2
          id="collections-heading"
          className="mt-0.5 font-display text-2xl font-bold text-[#29252F] sm:text-[1.75rem]"
        >
          Department Collections
        </h2>
      </div>

      <div className="space-y-6">
        {FEATURED_COLLECTIONS.map((col) => (
          <CollectionShelf key={col.id} collection={col} />
        ))}
      </div>
    </section>
  );
};
