import React, { useState } from 'react';
import { Clock, Eye, Heart, Minus, Plus, Star } from 'lucide-react';
import { discountPercent, formatINR, type Product } from '../data/catalog';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
  showStockBar?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(
  ({ product, showStockBar = false }) => {
    const {
      getCartQty,
      addToCart,
      updateQuantity,
      toggleWishlist,
      isWishlisted,
      setQuickViewProduct,
    } = useShop();
    const [imgFailed, setImgFailed] = useState(false);

    const qty = getCartQty(product.id);
    const saved = isWishlisted(product.id);
    const off = discountPercent(product.price, product.mrp);

    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE6F0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-md">
        {/* Clean uniform light-grey image container (CLS = 0) */}
        <div className="relative aspect-square w-full overflow-hidden bg-[#F4F2F7]">
          {/* Crisp Discount Badge */}
          {off > 0 && (
            <span className="absolute left-2.5 top-2.5 z-10 rounded-md bg-[#FFD43B] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#43236F] shadow-xs">
              {off}% OFF
            </span>
          )}

          {/* Minimal Wishlist & Quick View actions */}
          <div className="absolute right-2.5 top-2.5 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={
                saved
                  ? `Remove ${product.name} from wishlist`
                  : `Save ${product.name} to wishlist`
              }
              aria-pressed={saved}
              className={`flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E2EE] bg-white/95 shadow-xs transition active:scale-90 ${
                saved ? 'text-accent' : 'text-[#29252F]/60 hover:text-accent'
              }`}
            >
              <Heart className={`h-4 w-4 ${saved ? 'fill-accent' : ''}`} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              aria-label={`Quick view ${product.name}`}
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-[#E6E2EE] bg-white/95 text-[#29252F]/65 opacity-0 shadow-xs transition hover:text-accent-dark group-hover:opacity-100 focus-visible:opacity-100 sm:flex"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="block h-full w-full focus-visible:outline-none"
            tabIndex={-1}
            aria-label={`View details for ${product.name}`}
          >
            {!imgFailed ? (
              <img
                src={product.image}
                alt={product.name}
                width={420}
                height={420}
                loading="lazy"
                decoding="async"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
              />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center text-5xl"
                aria-hidden="true"
              >
                {product.emojiFallback}
              </div>
            )}
          </button>

          {/* Subtle delivery ETA chip */}
          <span className="absolute bottom-2 left-2.5 inline-flex items-center gap-1 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-[#29252F]/80">
            <Clock className="h-2.5 w-2.5 text-accent" aria-hidden="true" />
            {product.deliveryEta}
          </span>
        </div>

        {/* Clean minimal card content */}
        <div className="flex flex-1 flex-col p-2.5 sm:p-3.5">
          <div className="flex items-center justify-between gap-1 text-[10px] sm:text-[11px]">
            <span className="truncate font-medium text-[#29252F]/55">{product.brand}</span>
            <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-[#29252F]/80">
              <Star className="h-3 w-3 fill-[#FFD43B] text-[#E6B800]" aria-hidden="true" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="mt-1 line-clamp-2 min-h-[2.2rem] text-[12px] font-semibold leading-snug text-[#29252F] sm:min-h-[2.5rem] sm:text-[13px]">
            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              className="text-left transition hover:text-accent"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-0.5 text-[11px] text-[#29252F]/50">{product.unit}</p>

          {/* Deal Stock Progress Bar (only in Deals section) */}
          {showStockBar && typeof product.stockClaimedPercent === 'number' && (
            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between text-[10px] font-semibold">
                <span className="text-accent-dark">{product.stockClaimedPercent}% claimed</span>
                <span className="text-[#29252F]/45">Limited stock</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-[#F4F2F7]">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${product.stockClaimedPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Highlighted Discounted Price + Red-Cut MRP + Savings + Purple Add button */}
          <div className="mt-auto flex flex-col gap-2 pt-2.5 sm:flex-row sm:items-end sm:justify-between sm:pt-3">
            <div className="flex flex-col gap-1 leading-tight">
              <span className="inline-block w-fit rounded-md bg-[#FFF3BF] px-1.5 py-0.5 text-[15px] font-extrabold text-[#29252F] sm:text-[17px]">
                {formatINR(product.price)}
              </span>
              {product.mrp > product.price && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10.5px] font-semibold text-[#29252F]/60 line-through decoration-[#E03131] decoration-[1.75px] sm:text-[11px]">
                    {formatINR(product.mrp)}
                  </span>
                  <span className="text-[9.5px] font-bold text-accent sm:text-[10.5px]">
                    Save {formatINR(product.mrp - product.price)}
                  </span>
                </div>
              )}
            </div>

            {qty === 0 ? (
              <button
                type="button"
                onClick={() => addToCart(product.id, 1)}
                className="inline-flex h-8 w-full items-center justify-center gap-1 rounded-lg bg-accent px-3 text-xs font-bold text-white transition hover:bg-accent-dark active:scale-95 sm:w-auto sm:px-3.5"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add
              </button>
            ) : (
              <div
                className="inline-flex h-8 w-full items-center justify-between overflow-hidden rounded-lg bg-accent-dark text-white sm:w-auto"
                role="group"
                aria-label={`Quantity for ${product.name}`}
              >
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, qty - 1)}
                  className="flex h-full w-7 items-center justify-center transition hover:bg-accent"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="min-w-[22px] text-center text-xs font-bold text-[#FFD43B]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, qty + 1)}
                  className="flex h-full w-7 items-center justify-center transition hover:bg-accent"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </article>
    );
  }
);

ProductCard.displayName = 'ProductCard';
