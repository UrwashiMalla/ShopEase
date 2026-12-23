import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast, cartCount, isCartOpen } = useShop();

  if (toasts.length === 0) return null;

  const shiftUpForCartBar = cartCount > 0 && !isCartOpen;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={`pointer-events-none fixed left-1/2 z-[60] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4 sm:bottom-6 sm:left-auto sm:right-6 sm:translate-x-0 sm:px-0 ${
        shiftUpForCartBar ? 'bottom-22' : 'bottom-4'
      }`}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`animate-fade-in-up pointer-events-auto flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-bold shadow-lg ${
            toast.tone === 'warning'
              ? 'border-[#F59F00] bg-[#FFF3BF] text-[#5C3D00]'
              : toast.tone === 'info'
                ? 'border-accent-dark/15 bg-white text-accent-dark'
                : 'border-accent-dark bg-accent-dark text-[#FFFDF5]'
          }`}
        >
          {toast.tone === 'info' ? (
            <Info className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          ) : (
            <CheckCircle2
              className={`h-4 w-4 shrink-0 ${
                toast.tone === 'warning' ? 'text-[#D9480F]' : 'text-[#FFD43B]'
              }`}
              aria-hidden="true"
            />
          )}
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="opacity-70 hover:opacity-100"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
