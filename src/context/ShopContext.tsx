import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import {
  COUPONS,
  DELIVERY_LOCATIONS,
  PRODUCTS,
  type Coupon,
  type DeliveryLocation,
  type NavSection,
  type Product,
} from '../data/catalog';

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface DemoUser {
  name: string;
  email: string;
  phone: string;
  memberTier: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  tone?: 'success' | 'info' | 'warning';
}

interface ShopContextValue {
  cart: CartItem[];
  wishlist: string[];
  location: DeliveryLocation;
  activeNav: NavSection;
  activePromoIndex: number;
  selectedCategory: string;
  selectedSubcategory: string;
  searchQuery: string;
  appliedCoupon: Coupon | null;
  user: DemoUser | null;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isLocationOpen: boolean;
  isAccountOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  cartCount: number;
  cartSubtotal: number;
  cartMrpTotal: number;
  cartDiscount: number;
  deliveryFee: number;
  cartFinalTotal: number;
  addToCart: (productId: string, qty?: number) => void;
  updateQuantity: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getCartQty: (productId: string) => number;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  setLocation: (loc: DeliveryLocation) => void;
  setActiveNav: (nav: NavSection) => void;
  setActivePromoIndex: (idx: number) => void;
  setSelectedCategory: (catId: string) => void;
  setSelectedSubcategory: (sub: string) => void;
  setSearchQuery: (q: string) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  signInDemo: (name?: string, email?: string) => void;
  signOutDemo: () => void;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsLocationOpen: (open: boolean) => void;
  setIsAccountOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  pushToast: (message: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: number) => void;
  jumpToSection: (section: NavSection, category?: string, subcategory?: string) => void;
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

const STORAGE_KEY_CART = 'shopease_cart_v1';
const STORAGE_KEY_WISHLIST = 'shopease_wishlist_v1';
const STORAGE_KEY_LOC = 'shopease_location_v1';

const FREE_DELIVERY_THRESHOLD = 499;
const STANDARD_DELIVERY_FEE = 29;

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadJson<CartItem[]>(STORAGE_KEY_CART, [
      { productId: 'db-cake', quantity: 1 },
      { productId: 'fv-avocado', quantity: 1 },
    ])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEY_WISHLIST, ['el-headphones', 'fe-hamper'])
  );
  const [location, setLocationState] = useState<DeliveryLocation>(() => {
    const savedId = loadJson<string>(STORAGE_KEY_LOC, DELIVERY_LOCATIONS[0].id);
    return DELIVERY_LOCATIONS.find((l) => l.id === savedId) ?? DELIVERY_LOCATIONS[0];
  });

  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [activePromoIndex, setActivePromoIndex] = useState<number>(0);
  const [selectedCategory, setSelectedCategoryState] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const setSelectedCategory = useCallback((catId: string) => {
    setSelectedCategoryState(catId);
    setSelectedSubcategory('all');
  }, []);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [user, setUser] = useState<DemoUser | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LOC, JSON.stringify(location.id));
  }, [location]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastMessage['tone'] = 'success') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 2800);
    },
    [dismissToast]
  );

  const addToCart = useCallback(
    (productId: string, qty = 1) => {
      const prod = PRODUCTS.find((p) => p.id === productId);
      setCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === productId ? { ...i, quantity: Math.min(i.quantity + qty, 15) } : i
          );
        }
        return [...prev, { productId, quantity: qty }];
      });
      if (prod) {
        pushToast(`Added "${prod.name.split(' ').slice(0, 3).join(' ')}" to cart`, 'success');
      }
    },
    [pushToast]
  );

  const updateQuantity = useCallback((productId: string, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) {
        return prev.filter((i) => i.productId !== productId);
      }
      return prev.map((i) =>
        i.productId === productId ? { ...i, quantity: Math.min(qty, 15) } : i
      );
    });
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      pushToast('Item removed from cart', 'info');
    },
    [pushToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, []);

  const getCartQty = useCallback(
    (productId: string) => cart.find((i) => i.productId === productId)?.quantity ?? 0,
    [cart]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const prod = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          pushToast('Removed from wishlist', 'info');
          return prev.filter((id) => id !== productId);
        }
        pushToast(
          prod ? `Saved "${prod.name.split(' ').slice(0, 3).join(' ')}" to wishlist` : 'Saved to wishlist',
          'success'
        );
        return [...prev, productId];
      });
    },
    [pushToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const setLocation = useCallback(
    (loc: DeliveryLocation) => {
      setLocationState(loc);
      setIsLocationOpen(false);
      pushToast(`Delivering to ${loc.area}, ${loc.city} (${loc.eta})`, 'info');
    },
    [pushToast]
  );

  const { cartCount, cartSubtotal, cartMrpTotal, cartDiscount, deliveryFee, cartFinalTotal } =
    useMemo(() => {
      let count = 0;
      let subtotal = 0;
      let mrpTotal = 0;
      for (const item of cart) {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        if (prod) {
          count += item.quantity;
          subtotal += prod.price * item.quantity;
          mrpTotal += prod.mrp * item.quantity;
        }
      }
      let couponOff = 0;
      if (appliedCoupon && subtotal >= appliedCoupon.minCart) {
        if (appliedCoupon.discountPercent) {
          couponOff = Math.round((subtotal * appliedCoupon.discountPercent) / 100);
        } else if (appliedCoupon.flatOff) {
          couponOff = appliedCoupon.flatOff;
        }
      }
      const dFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
      const finalTotal = Math.max(0, subtotal - couponOff + dFee);
      return {
        cartCount: count,
        cartSubtotal: subtotal,
        cartMrpTotal: mrpTotal,
        cartDiscount: couponOff,
        deliveryFee: dFee,
        cartFinalTotal: finalTotal,
      };
    }, [cart, appliedCoupon]);

  const applyCoupon = useCallback(
    (rawCode: string) => {
      const code = rawCode.trim().toUpperCase();
      const found = COUPONS.find((c) => c.code === code);
      if (!found) {
        return { ok: false, message: 'Invalid code. Try EASE10, XMAS15 or GADGET20.' };
      }
      if (cartSubtotal < found.minCart) {
        return {
          ok: false,
          message: `Add ₹${found.minCart - cartSubtotal} more to unlock ${found.code}.`,
        };
      }
      setAppliedCoupon(found);
      pushToast(`Coupon ${found.code} applied!`, 'success');
      return { ok: true, message: `${found.code} applied successfully!` };
    },
    [cartSubtotal, pushToast]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    pushToast('Coupon removed', 'info');
  }, [pushToast]);

  const signInDemo = useCallback(
    (name = 'Aarav Sharma', email = 'aarav.demo@shopease.shop') => {
      setUser({
        name: name.trim() || 'Aarav Sharma',
        email: email.trim() || 'aarav.demo@shopease.shop',
        phone: '+91 98765 43210',
        memberTier: 'Shop Ease Gold (Demo)',
      });
      setIsAccountOpen(false);
      pushToast(`Welcome back, ${(name.trim() || 'Aarav').split(' ')[0]}!`, 'success');
    },
    [pushToast]
  );

  const signOutDemo = useCallback(() => {
    setUser(null);
    setIsAccountOpen(false);
    pushToast('Signed out of demo account', 'info');
  }, [pushToast]);

  const jumpToSection = useCallback((section: NavSection, category?: string, subcategory?: string) => {
    setActiveNav(section);
    if (category !== undefined) {
      setSelectedCategoryState(category);
      setSelectedSubcategory(subcategory ?? 'all');
    } else if (subcategory !== undefined) {
      setSelectedSubcategory(subcategory);
    }
    const targetId =
      section === 'home'
        ? 'top'
        : section === 'categories'
          ? 'categories-section'
          : section === 'deals'
            ? 'deals-section'
            : section === 'offers'
              ? 'offers-section'
              : 'catalog-section';
    window.setTimeout(() => {
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  }, []);

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        location,
        activeNav,
        activePromoIndex,
        selectedCategory,
        selectedSubcategory,
        searchQuery,
        appliedCoupon,
        user,
        isCartOpen,
        isWishlistOpen,
        isLocationOpen,
        isAccountOpen,
        quickViewProduct,
        toasts,
        cartCount,
        cartSubtotal,
        cartMrpTotal,
        cartDiscount,
        deliveryFee,
        cartFinalTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getCartQty,
        toggleWishlist,
        isWishlisted,
        setLocation,
        setActiveNav,
        setActivePromoIndex,
        setSelectedCategory,
        setSelectedSubcategory,
        setSearchQuery,
        applyCoupon,
        removeCoupon,
        signInDemo,
        signOutDemo,
        setIsCartOpen,
        setIsWishlistOpen,
        setIsLocationOpen,
        setIsAccountOpen,
        setQuickViewProduct,
        pushToast,
        dismissToast,
        jumpToSection,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
