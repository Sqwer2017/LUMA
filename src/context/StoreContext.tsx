import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, KelvinTemp, Language, LightingTheme } from '../types';
import { getProductById } from '../data/products';
import { translations } from '../i18n/translations';

export const FREE_SHIPPING_THRESHOLD = 350;
export const STANDARD_SHIPPING_EUR = 24;
export const PROMO_CODE_VALID = 'NORDIC10';
export const PROMO_DISCOUNT_RATE = 0.1;

interface StoreContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (typeof translations)[Language];

  theme: LightingTheme;
  setTheme: (theme: LightingTheme) => void;
  toggleTheme: () => void;
  ambientKelvin: KelvinTemp;
  setAmbientKelvin: (k: KelvinTemp) => void;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  promoCode: string | null;
  discountAmount: number;
  shippingCost: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  cartTotal: number;
  addToCart: (productId: string, finishId?: string, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, finishId: string, delta: number) => void;
  removeFromCart: (productId: string, finishId: string) => void;
  clearCart: () => void;
  applyPromoCode: (rawCode: string) => boolean;
  removePromoCode: () => void;

  favorites: string[];
  favoritesCount: number;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => void;

  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  isFavoritesOpen: boolean;
  openFavorites: () => void;
  closeFavorites: () => void;

  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  cart: 'luma_cart_v1',
  favorites: 'luma_favorites_v1',
  promo: 'luma_promo_v1',
  lang: 'luma_lang_v1',
  theme: 'luma_theme_v1',
};

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'ru' ? 'ru' : 'en';
  });

  const [theme, setThemeState] = useState<LightingTheme>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'evening' ? 'evening' : 'day';
  });

  const [ambientKelvin, setAmbientKelvin] = useState<KelvinTemp>(2700);

  const [cart, setCart] = useState<CartItem[]>(() =>
    safeParseJson<CartItem[]>(localStorage.getItem(STORAGE_KEYS.cart), [])
  );

  const [favorites, setFavorites] = useState<string[]>(() =>
    safeParseJson<string[]>(localStorage.getItem(STORAGE_KEYS.favorites), [])
  );

  const [promoCode, setPromoCode] = useState<string | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.promo);
    return saved === PROMO_CODE_VALID ? PROMO_CODE_VALID : null;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Sync DOM theme attribute & html lang
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (promoCode) {
      localStorage.setItem(STORAGE_KEYS.promo, promoCode);
    } else {
      localStorage.removeItem(STORAGE_KEYS.promo);
    }
  }, [promoCode]);

  // Global keyboard shortcuts (Cmd/Ctrl+K for instant search, Escape to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsCartOpen(false);
        setIsFavoritesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const setLang = useCallback((next: Language) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'en' ? 'ru' : 'en')), []);

  const setTheme = useCallback((next: LightingTheme) => setThemeState(next), []);
  const toggleTheme = useCallback(
    () => setThemeState((prev) => (prev === 'day' ? 'evening' : 'day')),
    []
  );

  const addToCart = useCallback((productId: string, finishId?: string, shouldOpen = true) => {
    const product = getProductById(productId);
    if (!product) return;
    const resolvedFinishId = finishId ?? product.finishes[0]?.id ?? 'default';

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.finishId === resolvedFinishId
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
        return updated;
      }
      return [...prev, { productId, finishId: resolvedFinishId, quantity: 1 }];
    });

    if (shouldOpen) {
      setIsFavoritesOpen(false);
      setIsSearchOpen(false);
      setIsCartOpen(true);
    }
  }, []);

  const updateQuantity = useCallback((productId: string, finishId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.finishId === finishId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId: string, finishId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.finishId === finishId))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const applyPromoCode = useCallback((rawCode: string): boolean => {
    const normalized = rawCode.trim().toUpperCase();
    if (normalized === PROMO_CODE_VALID) {
      setPromoCode(PROMO_CODE_VALID);
      return true;
    }
    return false;
  }, []);

  const removePromoCode = useCallback(() => setPromoCode(null), []);

  const isFavorite = useCallback(
    (productId: string) => favorites.includes(productId),
    [favorites]
  );

  const toggleFavorite = useCallback((productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const p = getProductById(item.productId);
        return sum + (p ? p.priceEur * item.quantity : 0);
      }, 0),
    [cart]
  );

  const discountAmount = useMemo(
    () => (promoCode === PROMO_CODE_VALID ? Math.round(cartSubtotal * PROMO_DISCOUNT_RATE) : 0),
    [promoCode, cartSubtotal]
  );

  const discountedSubtotal = Math.max(0, cartSubtotal - discountAmount);
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const freeShippingProgress = Math.min(100, (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const shippingCost =
    cart.length === 0 ? 0 : discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_EUR;
  const cartTotal = discountedSubtotal + shippingCost;

  const value = useMemo<StoreContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: translations[lang],
      theme,
      setTheme,
      toggleTheme,
      ambientKelvin,
      setAmbientKelvin,
      cart,
      cartCount,
      cartSubtotal,
      promoCode,
      discountAmount,
      shippingCost,
      freeShippingRemaining,
      freeShippingProgress,
      cartTotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      applyPromoCode,
      removePromoCode,
      favorites,
      favoritesCount: favorites.length,
      isFavorite,
      toggleFavorite,
      isCartOpen,
      openCart: () => {
        setIsFavoritesOpen(false);
        setIsSearchOpen(false);
        setIsCartOpen(true);
      },
      closeCart: () => setIsCartOpen(false),
      isFavoritesOpen,
      openFavorites: () => {
        setIsCartOpen(false);
        setIsSearchOpen(false);
        setIsFavoritesOpen(true);
      },
      closeFavorites: () => setIsFavoritesOpen(false),
      isSearchOpen,
      openSearch: () => {
        setIsCartOpen(false);
        setIsFavoritesOpen(false);
        setIsSearchOpen(true);
      },
      closeSearch: () => setIsSearchOpen(false),
    }),
    [
      lang,
      setLang,
      toggleLang,
      theme,
      setTheme,
      toggleTheme,
      ambientKelvin,
      cart,
      cartCount,
      cartSubtotal,
      promoCode,
      discountAmount,
      shippingCost,
      freeShippingRemaining,
      freeShippingProgress,
      cartTotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      applyPromoCode,
      removePromoCode,
      favorites,
      isFavorite,
      toggleFavorite,
      isCartOpen,
      isFavoritesOpen,
      isSearchOpen,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
