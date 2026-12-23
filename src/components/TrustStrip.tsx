import React, { useState } from 'react';
import { Award, CheckCircle2, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const FEATURES = [
  {
    icon: Truck,
    title: '12-Min Express Delivery',
    desc: 'Groceries, snacks & daily essentials right when you need them.',
  },
  {
    icon: Award,
    title: 'Best Daily Prices',
    desc: 'Everyday value pricing plus curated festive deals.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Checked',
    desc: 'Hand-picked produce, sealed electronics & verified brands.',
  },
  {
    icon: RefreshCw,
    title: 'Easy 7-Day Returns',
    desc: 'Simple doorstep pickup and hassle-free demo refunds.',
  },
];

export const TrustStrip: React.FC = () => {
  const { pushToast } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      pushToast('Please enter a valid email address', 'warning');
      return;
    }
    setSubscribed(true);
    setEmail('');
    pushToast('Subscribed! Watch for exclusive Shop Ease deals.', 'success');
  };

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6" aria-label="Why choose Shop Ease">
      {/* Clean Uniform Trust Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="flex items-start gap-3.5 rounded-2xl border border-[#EAE6F0] bg-white p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F2F7] text-accent">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#29252F]">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#29252F]/65">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Minimal Newsletter Banner */}
      <div className="mt-8 rounded-3xl border border-[#FFD43B]/60 bg-[#FFF8D6] p-6 sm:p-9">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-dark">
              Shop Ease Updates
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#29252F]">
              Get Early Access to Deals &amp; Coupons
            </h2>
            <p className="mt-1 text-sm text-[#29252F]/70">
              Demo newsletter for seasonal price drops and exclusive discount codes.
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-accent-dark px-5 py-3 text-sm font-bold text-[#FFD43B]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              Subscribed! Try code EASE10 at checkout.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-full border border-[#E6E2EE] bg-white px-5 py-2.5 text-sm font-medium text-[#29252F] placeholder:text-[#29252F]/45 focus:border-accent focus:outline-none sm:w-72"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-white transition hover:bg-accent-dark active:scale-95"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
