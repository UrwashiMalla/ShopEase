import React from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { useShop } from '../context/ShopContext';

/**
 * Persistent bottom "View Cart" bar (Blinkit/Zepto style):
 * - Visible whenever the cart has at least 1 item and the cart drawer is closed.
 * - Automatically hides when the cart is emptied or after an order is placed.
 */
export const FloatingCartBar: React.FC = () => {
  const { cartCount, cartFinalTotal, deliveryFee, isCartOpen, setIsCartOpen } = useShop();

  if (cartCount === 0 || isCartOpen) return null;

  return (
    <div className="pointer-events-none fixed bottom-4 left-0 right-0 z-40 flex justify-center px-3 sm:bottom-6 sm:px-4">
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        aria-label={`View cart with ${cartCount} ${cartCount === 1 ? 'item' : 'items'}, total ${formatINR(cartFinalTotal)}`}
        className="animate-fade-in-up pointer-events-auto flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border border-[#FFD43B]/45 bg-gradient-to-r from-[#2E1454] via-[#43236F] to-[#5B2E9E] px-3.5 py-2.5 text-left text-white shadow-2xl shadow-[#240F47]/40 transition duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98] sm:px-4 sm:py-3"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD43B] text-[#2E1454] shadow-sm">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-extrabold text-[#43236F] shadow-xs">
              {cartCount}
            </span>
          </span>

          <div className="min-w-0 leading-tight">
            <p className="text-xs font-bold text-[#FFD43B]">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} in cart
            </p>
            <p className="truncate text-[15px] font-extrabold text-white">
              {formatINR(cartFinalTotal)}
              <span className="ml-1.5 text-[10.5px] font-medium text-white/80">
                {deliveryFee === 0 ? '· Free delivery' : `· incl. ₹${deliveryFee} delivery`}
              </span>
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#FFD43B] px-3.5 py-2 text-xs font-extrabold text-[#2E1454] shadow-sm sm:px-4 sm:text-[13px]">
          View Cart
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
};
