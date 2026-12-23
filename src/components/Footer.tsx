import React from 'react';
import { Logo } from './Logo';
import { useShop } from '../context/ShopContext';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const { jumpToSection } = useShop();

  return (
    <footer className="mt-12 w-full border-t border-[#E6E2EE] bg-[#F4F2F7] text-[#29252F]">
      {/* Thin clean yellow brand accent bar */}
      <div className="h-1.5 w-full bg-[#FFD43B]" />

      {/* Full-width spacious footer body */}
      <div className="w-full px-5 pb-24 pt-14 sm:px-10 sm:pb-24 sm:pt-16 lg:px-14 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-12">
          {/* Brand Column (wider on desktop) */}
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#29252F]/75">
              Everything you need in one clean, reliable place — fresh groceries,
              electronics, fashion, baby care, beauty, kitchenware &amp; festive
              essentials delivered fast to your doorstep.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="inline-block rounded-lg border border-[#E6E2EE] bg-white px-3.5 py-2 text-xs font-semibold text-accent-dark">
                Frontend UI Demo · No Real Payments
              </span>
              <span className="inline-block rounded-lg bg-[#FFF3BF] px-3.5 py-2 text-xs font-bold text-[#29252F]">
                18 Hypermarket Departments
              </span>
            </div>
          </div>

          {/* Departments Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent-dark">
              Departments
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] font-medium text-[#29252F]/80">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('best-sellers', 'groceries')}
                  className="transition hover:text-accent"
                >
                  Groceries &amp; Staples
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('best-sellers', 'baby')}
                  className="transition hover:text-accent"
                >
                  Baby &amp; Kids Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('best-sellers', 'beauty')}
                  className="transition hover:text-accent"
                >
                  Beauty &amp; Personal Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('best-sellers', 'makeup')}
                  className="transition hover:text-accent"
                >
                  Makeup &amp; Cosmetics
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('deals', 'electronics')}
                  className="transition hover:text-accent"
                >
                  Electronics — Flat 20% Off
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('best-sellers', 'fashion')}
                  className="transition hover:text-accent"
                >
                  Fashion &amp; Footwear
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent-dark">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] font-medium text-[#29252F]/80">
              <li>Express 12-Minute Delivery FAQ</li>
              <li>Easy 7-Day Demo Returns</li>
              <li>Festive Gift Wrapping Guide</li>
              <li>Track Demo Order Status</li>
              <li>Quality Assurance Promise</li>
              <li>Sustainability &amp; Eco Bags</li>
            </ul>
          </div>

          {/* Demo Coupon Codes Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent-dark">
              Demo Coupons
            </h3>
            <div className="mt-4 space-y-2.5">
              {[
                { code: 'EASE10', desc: '10% off orders ₹499+' },
                { code: 'XMAS15', desc: '15% off festive ₹799+' },
                { code: 'GADGET20', desc: '₹250 off orders ₹1,499+' },
              ].map((c) => (
                <div
                  key={c.code}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#E6E2EE] bg-white px-3.5 py-2.5 text-xs"
                >
                  <span className="font-mono font-bold text-accent-dark">{c.code}</span>
                  <span className="text-right text-[#29252F]/70">{c.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#E6E2EE] pt-7 text-xs text-[#29252F]/65 sm:flex-row sm:text-[13px]">
          <p>© {CURRENT_YEAR} Shop Ease. Crafted for UI demonstration.</p>
          <p>Original brand identity · All products &amp; checkout are simulated.</p>
        </div>
      </div>
    </footer>
  );
};
