import React, { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { COUPONS, PRODUCTS, formatINR } from '../data/catalog';
import { useShop } from '../context/ShopContext';

const FREE_DELIVERY_GOAL = 499;

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartSubtotal,
    cartMrpTotal,
    cartDiscount,
    deliveryFee,
    cartFinalTotal,
    appliedCoupon,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    location,
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<{ orderId: string; total: number } | null>(null);

  if (!isCartOpen) return null;

  const remainingForFree = Math.max(0, FREE_DELIVERY_GOAL - cartSubtotal);
  const freeProgress = Math.min(100, (cartSubtotal / FREE_DELIVERY_GOAL) * 100);
  const mrpSavings = Math.max(0, cartMrpTotal - cartSubtotal);
  const totalSavings = mrpSavings + cartDiscount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
  };

  const handleCheckout = () => {
    const id = `SE-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderSuccess({ orderId: id, total: cartFinalTotal });
    clearCart();
  };

  const handleClose = () => {
    setOrderSuccess(null);
    setCouponMsg(null);
    setIsCartOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#FFFDF7] md:bg-accent-dark/40 md:backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={handleClose}
    >
      <div
        className="animate-slide-in-right flex h-full w-full flex-col bg-[#FFFDF7] md:max-w-md md:shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#FFD43B]/60 bg-gradient-to-r from-[#FFD43B] to-[#FFE066] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-dark text-[#FFD43B]">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-accent-dark">Your Cart</h2>
              <p className="text-[11px] font-semibold text-accent-dark/80">
                Express delivery to {location.city} ({location.eta})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-accent-dark transition hover:bg-white"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {orderSuccess ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#D3F9D8] text-accent">
              <CheckCircle2 className="h-11 w-11" aria-hidden="true" />
            </div>
            <span className="rounded-full bg-[#FFF3BF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-accent-dark">
              Demo Order Confirmed
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-accent-dark">
              Yay! Order Placed
            </h3>
            <p className="mt-2 max-w-xs text-sm text-[#26332D]/80">
              Order <strong>{orderSuccess.orderId}</strong> for{' '}
              <strong>{formatINR(orderSuccess.total)}</strong> would arrive in{' '}
              <strong>{location.eta}</strong> at {location.area}.
            </p>
            <p className="mt-3 rounded-xl bg-[#F5F6F3] px-4 py-2 text-xs font-medium text-[#26332D]/70">
              No payment was charged — this is a frontend UI demonstration.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-full bg-accent-dark px-6 py-2.5 text-sm font-bold text-[#FFD43B] shadow-md transition hover:bg-accent"
            >
              Continue Shopping
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span className="mb-3 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF3BF] text-4xl">
              🛒
            </span>
            <h3 className="font-display text-xl font-bold text-accent-dark">Your cart feels light!</h3>
            <p className="mt-1.5 max-w-xs text-sm text-[#26332D]/70">
              Add groceries, Christmas treats, or electronics to see instant savings here.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-5 rounded-full bg-accent-dark px-6 py-2.5 text-sm font-bold text-[#FFD43B] transition hover:bg-accent"
            >
              Explore Shop Ease
            </button>
          </div>
        ) : (
          <>
            {/* Free Delivery Progress */}
            <div className="border-b border-[#F5F6F3] bg-white px-5 py-3">
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                {remainingForFree === 0 ? (
                  <span className="text-accent">🎉 You unlocked FREE express delivery!</span>
                ) : (
                  <span className="text-[#26332D]">
                    Add <span className="text-accent-dark">{formatINR(remainingForFree)}</span> more
                    for FREE delivery
                  </span>
                )}
                <span className="text-accent-dark">{Math.round(freeProgress)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#FFF3BF]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-accent-dark transition-all duration-300"
                  style={{ width: `${freeProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Items Scroll Area */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                {cart.map((item) => {
                  const prod = PRODUCTS.find((p) => p.id === item.productId);
                  if (!prod) return null;
                  return (
                    <li
                      key={item.productId}
                      className="flex gap-3 rounded-2xl border border-[#FFD43B]/45 bg-white p-3 shadow-sm"
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        width={68}
                        height={68}
                        className="h-17 w-17 shrink-0 rounded-xl bg-[#F5F6F3] object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="line-clamp-2 text-xs font-bold leading-snug text-[#26332D]">
                            {prod.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(prod.id)}
                            className="shrink-0 rounded-lg p-1 text-[#26332D]/45 transition hover:bg-[#FFE3E3] hover:text-[#C92A2A]"
                            aria-label={`Remove ${prod.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#26332D]/60">{prod.unit}</p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-[#FFF3BF] px-1.5 py-0.5 text-sm font-extrabold text-[#29252F]">
                              {formatINR(prod.price * item.quantity)}
                            </span>
                            {prod.mrp > prod.price && (
                              <span className="text-[10.5px] font-medium text-[#29252F]/60 line-through decoration-[#E03131] decoration-[1.5px]">
                                {formatINR(prod.mrp * item.quantity)}
                              </span>
                            )}
                          </div>
                          <div className="inline-flex h-7 items-center overflow-hidden rounded-lg bg-accent-dark text-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(prod.id, item.quantity - 1)}
                              className="flex h-full w-7 items-center justify-center hover:bg-accent"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[20px] text-center text-xs font-bold text-[#FFD43B]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(prod.id, item.quantity + 1)}
                              className="flex h-full w-7 items-center justify-center hover:bg-accent"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Coupon Box */}
              <div className="mt-5 rounded-2xl border border-dashed border-accent/40 bg-accent-tint/60 p-3.5">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-accent-dark">
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  Apply Promo Coupon
                </div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs">
                    <span className="font-bold text-accent">
                      {appliedCoupon.code} applied (-{formatINR(cartDiscount)})
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="font-bold text-[#C92A2A] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <>
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <label htmlFor="coupon-input" className="sr-only">
                        Coupon code
                      </label>
                      <input
                        id="coupon-input"
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Enter EASE10 or XMAS15"
                        className="flex-1 rounded-xl border border-accent-dark/15 bg-white px-3 py-1.5 text-xs font-semibold uppercase focus:border-accent-dark focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-accent-dark px-3.5 py-1.5 text-xs font-bold text-[#FFD43B] hover:bg-accent"
                      >
                        Apply
                      </button>
                    </form>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {COUPONS.map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => {
                            const res = applyCoupon(c.code);
                            setCouponMsg({ ok: res.ok, text: res.message });
                          }}
                          className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-accent-dark shadow-sm hover:bg-[#FFD43B]"
                        >
                          {c.code}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {couponMsg && (
                  <p
                    className={`mt-1.5 text-[11px] font-semibold ${
                      couponMsg.ok ? 'text-accent' : 'text-[#C92A2A]'
                    }`}
                  >
                    {couponMsg.text}
                  </p>
                )}
              </div>
            </div>

            {/* Footer Totals + Checkout */}
            <div className="border-t border-[#FFD43B]/60 bg-white px-5 py-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#26332D]/75">
                  <span>Item Subtotal</span>
                  <span className="font-semibold">{formatINR(cartSubtotal)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-accent">
                    <span>Coupon Savings ({appliedCoupon?.code})</span>
                    <span className="font-bold">-{formatINR(cartDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#26332D]/75">
                  <span>Delivery Fee</span>
                  <span className={`font-bold ${deliveryFee === 0 ? 'text-accent' : ''}`}>
                    {deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#F5F6F3] pt-2 text-sm font-extrabold text-accent-dark">
                  <span>Total Payable</span>
                  <span>{formatINR(cartFinalTotal)}</span>
                </div>
              </div>

              {totalSavings > 0 && (
                <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-[#FFF3BF] py-1.5 text-[11px] font-bold text-accent-dark">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Total Savings on this order: {formatINR(totalSavings)}
                </div>
              )}

              <button
                type="button"
                onClick={handleCheckout}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-accent-dark py-3.5 text-sm font-extrabold text-[#FFD43B] shadow-lg shadow-accent-dark/25 transition hover:bg-accent active:scale-[0.98]"
              >
                Place Demo Order · {formatINR(cartFinalTotal)}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
