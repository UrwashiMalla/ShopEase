import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Layers } from 'lucide-react';
import { CATEGORIES, type Category } from '../data/catalog';
import { useShop } from '../context/ShopContext';

/**
 * Clean minimal department card inspired by the uploaded reference layout:
 * - Soft minimal bright image area with centered relatable product visual
 * - Yellow pill badge overlapping bottom-center of image
 * - Crisp white bottom section with category title & item count
 * - Uses Shop Ease Royal Purple + Yellow identity (no copied reference colors)
 */
const DepartmentCard: React.FC<{
  cat: Category;
  isSelected: boolean;
  onSelect: (id: string) => void;
}> = React.memo(({ cat, isSelected, onSelect }) => {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(cat.id)}
      aria-pressed={isSelected}
      className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-white text-center shadow-[0_1px_4px_rgba(0,0,0,0.05)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-dark ${
        isSelected
          ? 'border-accent-dark ring-2 ring-accent-dark/20 shadow-md'
          : 'border-[#EAE7F2] hover:border-accent-dark/45'
      }`}
    >
      {/* Minimal clean image container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F7FA]">
        {!failed ? (
          <img
            src={cat.image}
            alt={cat.name}
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-4xl" aria-hidden="true">
            {cat.emoji}
          </span>
        )}

        {/* Yellow pill promo overlapping bottom-center */}
        <span className="absolute bottom-2 left-1/2 max-w-[92%] -translate-x-1/2 truncate whitespace-nowrap rounded-full bg-[#FFD43B] px-2.5 py-0.5 text-[9.5px] font-extrabold text-[#26332D] shadow-sm sm:bottom-2.5 sm:px-3 sm:text-[10px]">
          {cat.promoBadge}
        </span>
      </div>

      {/* Clean white card footer */}
      <div className="flex flex-1 flex-col items-center justify-center px-2 py-2.5 sm:px-3 sm:py-3">
        <h3
          className={`line-clamp-1 text-[11.5px] font-extrabold leading-snug transition-colors sm:text-[13px] ${
            isSelected ? 'text-accent-dark' : 'text-[#26332D] group-hover:text-accent-dark'
          }`}
        >
          {cat.name}
        </h3>
        <span className="mt-0.5 text-[10px] font-medium text-[#26332D]/60 sm:text-[11px]">
          {cat.displayCount}
        </span>
      </div>
    </button>
  );
});

DepartmentCard.displayName = 'DepartmentCard';

export const DepartmentGrid: React.FC = () => {
  const {
    selectedCategory,
    selectedSubcategory,
    setSelectedCategory,
    setSelectedSubcategory,
    setActiveNav,
  } = useShop();

  const [expandedMobile, setExpandedMobile] = useState(false);

  const activeDept = CATEGORIES.find((c) => c.id === selectedCategory);

  const handleSelectDept = (id: string) => {
    setSelectedCategory(id);
    setActiveNav('categories');
    window.setTimeout(() => {
      document
        .getElementById('catalog-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 20);
  };

  const handleSubClick = (sub: string) => {
    setSelectedSubcategory(sub);
    document
      .getElementById('catalog-section')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="categories-section"
      aria-labelledby="departments-heading"
      className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-12"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Hypermarket Aisles
          </span>
          <h2
            id="departments-heading"
            className="mt-0.5 font-display text-2xl font-bold text-[#29252F] sm:text-[1.75rem]"
          >
            Shop by Department
          </h2>
          <p className="mt-1 text-xs font-medium text-[#29252F]/60 sm:text-sm">
            Click any department to jump straight to its products.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedCategory('all');
            setSelectedSubcategory('all');
            document
              .getElementById('catalog-section')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="text-xs font-bold text-accent underline decoration-[#FFD43B] decoration-2 underline-offset-4 transition hover:text-accent-dark"
        >
          Browse all products
        </button>
      </div>

      {/* Minimal Static 18-Department Responsive Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
        {CATEGORIES.map((cat, idx) => (
          <div
            key={cat.id}
            className={!expandedMobile && idx >= 8 ? 'hidden sm:block' : 'block'}
          >
            <DepartmentCard
              cat={cat}
              isSelected={selectedCategory === cat.id}
              onSelect={handleSelectDept}
            />
          </div>
        ))}
      </div>

      {/* Mobile Expand / Collapse Button */}
      <div className="mt-4 flex justify-center sm:hidden">
        <button
          type="button"
          onClick={() => setExpandedMobile((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-accent-dark/20 bg-[#FFF3BF] px-5 py-2 text-xs font-extrabold text-accent-dark"
        >
          {expandedMobile ? (
            <>
              Show Fewer Departments <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              View All 18 Departments <ChevronDown className="h-4 w-4" />
            </>
          )}
        </button>
      </div>

      {/* Minimal Subcategory Explorer Panel */}
      {activeDept && (
        <div className="animate-fade-in-up mt-6 rounded-2xl border border-[#EAE6F0] bg-white p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                Subcategories in
              </span>
              <h3 className="font-display text-lg font-bold text-[#29252F]">
                {activeDept.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('catalog-section')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-white hover:bg-accent-dark"
            >
              View Products →
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSubClick('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedSubcategory === 'all'
                  ? 'bg-accent-dark text-white'
                  : 'border border-[#E6E2EE] bg-[#F4F2F7] text-[#29252F] hover:bg-[#FFF3BF]'
              }`}
            >
              All {activeDept.shortName}
            </button>
            {activeDept.subcategories.map((sub) => {
              const active = selectedSubcategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => handleSubClick(sub)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-accent text-white'
                      : 'border border-[#E6E2EE] bg-white text-[#29252F] hover:border-accent hover:text-accent'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
