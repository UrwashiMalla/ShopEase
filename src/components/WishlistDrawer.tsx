import React from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/catalog';
import { useShop } from '../context/ShopContext';

export const WishlistDrawer: React.FC = () => {
  const { isWishlistOpen, setIsWishlistOpen, wishlist, toggleWishlist, addToCart } = useShop();

  if (!isWishlistOpen) return null;

  const items = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#FFFDF7] md:bg-accent-dark/40 md:backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
      onClick={() => setIsWishlistOpen(false)}
    >
      <div
        className="animate-slide-in-right flex h-full w-full flex-col bg-[#FFFDF7] md:max-w-md md:shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#FFD43B]/60 bg-gradient-to-r from-[#FFE3E3] via-[#FFF0F6] to-[#FFF3BF] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C92A2A] text-white">
              <Heart className="h-5 w-5 fill-white" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-accent-dark">Saved Wishlist</h2>
              <p className="text-[11px] font-semibold text-[#26332D]/70">
                {items.length} favorite{items.length === 1 ? '' : 's'} saved
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-accent-dark hover:bg-white"
            aria-label="Close wishlist"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span className="mb-3 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFE3E3] text-4xl">
              💝
            </span>
            <h3 className="font-display text-xl font-bold text-accent-dark">No saved items yet</h3>
            <p className="mt-1.5 max-w-xs text-sm text-[#26332D]/70">
              Tap the heart icon on any product to bookmark gifts and deals for later.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="space-y-3">
              {items.map((prod) => (
                <li
                  key={prod.id}
                  className="flex gap-3 rounded-2xl border border-[#FFD43B]/45 bg-white p-3 shadow-sm"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    width={72}
                    height={72}
                    className="h-18 w-18 shrink-0 rounded-xl bg-[#F5F6F3] object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="line-clamp-2 text-xs font-bold text-[#26332D]">{prod.name}</h3>
                    <p className="text-[11px] text-[#26332D]/60">{prod.unit}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <span className="rounded bg-[#FFF3BF] px-1.5 py-0.5 text-sm font-extrabold text-[#29252F]">
                        {formatINR(prod.price)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(prod.id, 1);
                            toggleWishlist(prod.id);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-accent-dark px-2.5 py-1.5 text-[11px] font-bold text-[#FFD43B] hover:bg-accent"
                        >
                          <ShoppingBag className="h-3 w-3" aria-hidden="true" />
                          Move to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(prod.id)}
                          className="rounded-lg p-1.5 text-[#26332D]/45 hover:bg-[#FFE3E3] hover:text-[#C92A2A]"
                          aria-label={`Remove ${prod.name} from wishlist`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistDrawer;
