import React, { useState } from 'react';
import {
  Check,
  Clock,
  Heart,
  LogOut,
  MapPin,
  Plus,
  Star,
  User,
  X,
} from 'lucide-react';
import { DELIVERY_LOCATIONS, discountPercent, formatINR } from '../data/catalog';
import { useShop } from '../context/ShopContext';

export const LocationModal: React.FC = () => {
  const { isLocationOpen, setIsLocationOpen, location, setLocation } = useShop();
  const [pincode, setPincode] = useState('');

  if (!isLocationOpen) return null;

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) return;
    setLocation({
      id: `custom-${pincode.trim()}`,
      label: 'Custom',
      city: `Pincode ${pincode.trim()}`,
      area: 'Express Service Zone',
      pincode: pincode.trim(),
      eta: '15 mins',
    });
    setPincode('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-[#FFFDF7] md:items-center md:bg-accent-dark/45 md:p-4 md:backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Choose delivery location"
      onClick={() => setIsLocationOpen(false)}
    >
      <div
        className="animate-fade-in-up flex h-full w-full flex-col overflow-y-auto bg-[#FFFDF7] md:h-auto md:max-w-md md:overflow-hidden md:rounded-3xl md:shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-gradient-to-r from-[#FFD43B] to-[#FFE066] px-5 py-4">
          <h2 className="font-display text-lg font-bold text-accent-dark">Select Delivery Location</h2>
          <button
            type="button"
            onClick={() => setIsLocationOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-accent-dark hover:bg-white"
            aria-label="Close location modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          <form onSubmit={handlePincodeSubmit} className="mb-4 flex gap-2">
            <label htmlFor="pincode-input" className="sr-only">
              Enter 6-digit pincode
            </label>
            <input
              id="pincode-input"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter 6-digit pincode (e.g. 560001)"
              className="flex-1 rounded-xl border border-accent-dark/20 bg-white px-3.5 py-2 text-sm font-medium focus:border-accent-dark focus:outline-none"
            />
            <button
              type="submit"
              disabled={pincode.length !== 6}
              className="rounded-xl bg-accent-dark px-4 py-2 text-xs font-bold text-[#FFD43B] disabled:opacity-40"
            >
              Check
            </button>
          </form>

          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-accent">
            Saved Demo Addresses
          </p>
          <ul className="space-y-2">
            {DELIVERY_LOCATIONS.map((loc) => {
              const selected = loc.id === location.id;
              return (
                <li key={loc.id}>
                  <button
                    type="button"
                    onClick={() => setLocation(loc)}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${
                      selected
                        ? 'border-accent-dark bg-[#FFF3BF]/70'
                        : 'border-[#F5F6F3] bg-white hover:border-[#FFD43B]'
                    }`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-dark text-[#FFD43B]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-accent-dark">
                        {loc.label} · {loc.city}{' '}
                        <span className="font-medium text-[#26332D]/60">({loc.pincode})</span>
                      </p>
                      <p className="truncate text-[11px] text-[#26332D]/75">{loc.area}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end">
                      <span className="text-[11px] font-extrabold text-accent">{loc.eta}</span>
                      {selected && <Check className="mt-0.5 h-3.5 w-3.5 text-accent-dark" />}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const AccountModal: React.FC = () => {
  const { isAccountOpen, setIsAccountOpen, user, signInDemo, signOutDemo } = useShop();
  const [name, setName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav.demo@shopease.shop');

  if (!isAccountOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-[#FFFDF7] md:items-center md:bg-accent-dark/45 md:p-4 md:backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="My account"
      onClick={() => setIsAccountOpen(false)}
    >
      <div
        className="animate-fade-in-up flex h-full w-full flex-col overflow-y-auto bg-[#FFFDF7] md:h-auto md:max-w-sm md:overflow-hidden md:rounded-3xl md:shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-gradient-to-r from-[#FFD43B] to-[#FFE066] px-5 py-4">
          <h2 className="font-display text-lg font-bold text-accent-dark">
            {user ? 'My Account' : 'Welcome to Shop Ease'}
          </h2>
          <button
            type="button"
            onClick={() => setIsAccountOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-accent-dark hover:bg-white"
            aria-label="Close account modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          {user ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-2xl bg-[#FFF3BF]/70 p-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-dark text-[#FFD43B]">
                  <User className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-accent-dark">{user.name}</p>
                  <p className="text-xs text-[#26332D]/70">{user.email}</p>
                  <span className="mt-1 inline-flex rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-white">
                    {user.memberTier}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-center text-xs">
                <div className="rounded-2xl border border-[#F5F6F3] bg-white p-3">
                  <p className="font-display text-xl font-bold text-accent-dark">12</p>
                  <p className="text-[#26332D]/65">Demo Orders</p>
                </div>
                <div className="rounded-2xl border border-[#F5F6F3] bg-white p-3">
                  <p className="font-display text-xl font-bold text-accent">₹1,420</p>
                  <p className="text-[#26332D]/65">Total Saved</p>
                </div>
              </div>
              <button
                type="button"
                onClick={signOutDemo}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#C92A2A]/25 bg-[#FFE3E3]/60 py-2.5 text-xs font-bold text-[#C92A2A] hover:bg-[#FFE3E3]"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                signInDemo(name, email);
              }}
              className="space-y-3.5"
            >
              <p className="rounded-xl bg-accent-tint px-3 py-2 text-[11px] font-medium text-accent-dark">
                This is a fake frontend demo login — no real authentication or password required.
              </p>
              <div>
                <label htmlFor="demo-name" className="mb-1 block text-xs font-bold text-[#26332D]">
                  Display Name
                </label>
                <input
                  id="demo-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-accent-dark/15 bg-white px-3 py-2 text-sm focus:border-accent-dark focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="demo-email" className="mb-1 block text-xs font-bold text-[#26332D]">
                  Demo Email
                </label>
                <input
                  id="demo-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-accent-dark/15 bg-white px-3 py-2 text-sm focus:border-accent-dark focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-2xl bg-accent-dark py-3 text-sm font-bold text-[#FFD43B] shadow-md transition hover:bg-accent"
              >
                Continue as Demo Shopper
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useShop();

  if (!quickViewProduct) return null;

  const p = quickViewProduct;
  const saved = isWishlisted(p.id);
  const off = discountPercent(p.price, p.mrp);

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-[#FFFDF7] md:items-center md:bg-accent-dark/45 md:p-4 md:backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={p.name}
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="animate-fade-in-up relative grid h-full w-full grid-cols-1 content-start overflow-y-auto bg-[#FFFDF7] md:h-auto md:max-h-[90vh] md:max-w-2xl md:grid-cols-2 md:content-normal md:overflow-hidden md:rounded-[28px] md:shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-accent-dark shadow-sm hover:bg-white"
          aria-label="Close product preview"
        >
          <X className="h-4 w-4" />
        </button>

        <div className={`relative aspect-square bg-gradient-to-br ${p.bgGradient}`}>
          <img
            src={p.image}
            alt={p.name}
            width={480}
            height={480}
            className="h-full w-full object-cover"
          />
          {off > 0 && (
            <span className="absolute left-3.5 top-3.5 rounded-full bg-accent-dark px-3 py-1 text-xs font-extrabold text-[#FFD43B]">
              {off}% OFF
            </span>
          )}
        </div>

        <div className="flex flex-col p-6">
          <div className="flex items-center justify-between gap-2 text-xs font-bold">
            <span className="text-accent">{p.brand}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3BF] px-2 py-0.5 text-accent-dark">
              <Star className="h-3 w-3 fill-[#F59F00] text-[#F59F00]" aria-hidden="true" />
              {p.rating} ({p.reviews})
            </span>
          </div>

          <h2 className="mt-2 font-display text-xl font-bold leading-snug text-accent-dark">
            {p.name}
          </h2>
          <p className="mt-0.5 text-xs font-semibold text-[#26332D]/60">{p.unit}</p>

          <p className="mt-3 text-xs leading-relaxed text-[#26332D]/85">{p.description}</p>

          <ul className="mt-3 space-y-1.5 text-xs text-[#26332D]/80">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full bg-accent-tint px-3 py-1 text-[11px] font-bold text-accent-dark">
            <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Estimated delivery: {p.deliveryEta}
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <div className="flex flex-col gap-1.5">
              <p className="inline-block w-fit rounded-lg bg-[#FFF3BF] px-2.5 py-1 text-3xl font-extrabold leading-none text-[#29252F]">
                {formatINR(p.price)}
              </p>
              {p.mrp > p.price && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#29252F]/60 line-through decoration-[#E03131] decoration-[1.75px]">
                    MRP {formatINR(p.mrp)}
                  </span>
                  <span className="text-xs font-bold text-accent">
                    Save {formatINR(p.mrp - p.price)}
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(p.id)}
                className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition ${
                  saved
                    ? 'border-[#C92A2A]/30 bg-[#FFE3E3] text-[#C92A2A]'
                    : 'border-accent-dark/15 bg-white text-[#26332D]/70 hover:text-[#C92A2A]'
                }`}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`h-5 w-5 ${saved ? 'fill-[#C92A2A]' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(p.id, 1);
                  setQuickViewProduct(null);
                }}
                className="inline-flex h-11 items-center gap-1.5 rounded-2xl bg-accent-dark px-5 text-sm font-bold text-[#FFD43B] shadow-md transition hover:bg-accent"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
