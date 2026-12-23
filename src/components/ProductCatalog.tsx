import React, { useMemo, useState } from 'react';
import { ArrowUpDown, ChevronDown, SearchX } from 'lucide-react';
import { CATEGORIES, PRODUCTS, discountPercent } from '../data/catalog';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';

type CollectionTab = 'all' | 'best-sellers' | 'new-arrivals' | 'deals' | 'offers';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount' | 'rating';

const INITIAL_PAGE_SIZE = 12;

export const ProductCatalog: React.FC = () => {
  const {
    selectedCategory,
    selectedSubcategory,
    setSelectedCategory,
    setSelectedSubcategory,
    searchQuery,
    setSearchQuery,
    activeNav,
    setActiveNav,
  } = useShop();
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_PAGE_SIZE);

  const activeTab: CollectionTab =
    activeNav === 'best-sellers' ||
    activeNav === 'new-arrivals' ||
    activeNav === 'deals' ||
    activeNav === 'offers'
      ? activeNav
      : 'all';

  const activeDept = useMemo(
    () => CATEGORIES.find((c) => c.id === selectedCategory),
    [selectedCategory]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory === 'festive') {
        if (!p.isFestive) return false;
      } else if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      if (selectedSubcategory !== 'all' && p.subcategory !== selectedSubcategory) {
        return false;
      }
      if (activeTab === 'best-sellers' && !p.isBestSeller) return false;
      if (activeTab === 'new-arrivals' && !p.isNewArrival) return false;
      if (activeTab === 'deals' && !p.isDeal) return false;
      if (activeTab === 'offers' && !p.isOffer) return false;
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'discount')
      sorted.sort((a, b) => discountPercent(b.price, b.mrp) - discountPercent(a.price, a.mrp));
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [selectedCategory, selectedSubcategory, activeTab, searchQuery, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = filteredProducts.length > visibleCount;
  const hasActiveFilter =
    selectedCategory !== 'all' || selectedSubcategory !== 'all' || searchQuery.trim() !== '';

  const headingTitle =
    selectedCategory === 'festive'
      ? 'Festive Specials'
      : selectedSubcategory !== 'all'
        ? selectedSubcategory
        : activeDept?.name ?? 'All Products';

  return (
    <section
      id="catalog-section"
      aria-labelledby="catalog-heading"
      className="mx-auto max-w-[1400px] scroll-mt-[140px] px-4 py-12 sm:px-6"
    >
      {/* Clean Minimal Header Row */}
      <div className="mb-7 flex flex-col gap-4 border-b border-[#EAE6F0] pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
            {searchQuery.trim()
              ? `Search results for "${searchQuery.trim()}"`
              : activeDept
                ? `${activeDept.name}`
                : 'Catalog'}
          </p>
          <h2 id="catalog-heading" className="mt-0.5 font-display text-2xl font-bold text-[#29252F] sm:text-[1.75rem]">
            {headingTitle}
            <span className="ml-2 text-sm font-medium text-[#29252F]/45">
              ({filteredProducts.length})
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setActiveNav('home');
                setVisibleCount(INITIAL_PAGE_SIZE);
              }}
              className="text-xs font-bold text-accent underline decoration-[#FFD43B] decoration-2 underline-offset-4 transition hover:text-accent-dark"
            >
              Show all products
            </button>
          )}

          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <label htmlFor="sort-products" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-lg border border-[#E6E2EE] bg-white px-3 py-1.5 text-xs font-semibold text-[#29252F] focus:border-accent focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="discount">Highest Discount</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {visibleProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-9 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 12)}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6E2EE] bg-white px-7 py-2.5 text-sm font-bold text-accent-dark shadow-xs transition hover:border-accent hover:bg-[#F4F2F7]"
              >
                Load More Products ({filteredProducts.length - visibleCount} more)
                <ChevronDown className="h-4 w-4 text-accent" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAE6F0] bg-white px-6 py-16 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F2F7] text-accent">
            <SearchX className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="font-display text-lg font-bold text-[#29252F]">
            No matching products right now
          </h3>
          <p className="mt-1 max-w-sm text-sm text-[#29252F]/65">
            Try clearing your filter to browse all products across Shop Ease.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {selectedSubcategory !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedSubcategory('all')}
                className="rounded-full border border-[#E6E2EE] bg-[#F4F2F7] px-5 py-2 text-xs font-bold text-[#29252F]"
              >
                Show All in {activeDept?.shortName}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setActiveNav('home');
                setVisibleCount(INITIAL_PAGE_SIZE);
              }}
              className="rounded-full bg-accent px-5 py-2 text-xs font-bold text-white transition hover:bg-accent-dark"
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
