import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowRight, Check, Minus, Plus, Tag, Trash2, Truck, X } from 'lucide-react';
import { getProductById } from '../data/products';
import { formatEur } from '../i18n/translations';
import { useStore } from '../context/StoreContext';

export function CartDrawer() {
  const {
    lang,
    t,
    theme,
    cart,
    cartCount,
    cartSubtotal,
    promoCode,
    discountAmount,
    shippingCost,
    freeShippingRemaining,
    freeShippingProgress,
    cartTotal,
    updateQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
    isCartOpen,
    closeCart,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState(false);
  const navigate = useNavigate();

  const isEvening = theme === 'evening';

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyPromoCode(promoInput);
    if (ok) {
      setPromoError(false);
      setPromoInput('');
    } else {
      setPromoError(true);
    }
  };

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div
      aria-hidden={!isCartOpen}
      className={`fixed inset-0 z-50 ${isCartOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="drawer-backdrop fixed inset-0 bg-black/40 backdrop-blur-[2px]"
        style={{ opacity: isCartOpen ? 1 : 0 }}
      />

      {/* Right Slide-Over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t.cart.title}
        className="drawer-sheet fixed top-0 right-0 flex h-full w-full max-w-[440px] flex-col border-l"
        style={{
          backgroundColor: 'var(--bg-page)',
          borderColor: 'var(--border-hairline)',
          transform: isCartOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b px-6 py-5"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-baseline gap-2.5">
            <h2
              className="font-editorial text-[28px] leading-none font-normal"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.cart.title}
            </h2>
            <span
              className="tabular text-[12px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              ({cartCount})
            </span>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close Cart"
            className="press-scale cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-sm transition-colors hover:bg-[var(--bg-card)]"
            style={{ color: 'var(--text-primary)' }}
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free EU Shipping Progress Bar */}
        {cart.length > 0 && (
          <div
            className="border-b px-6 py-4"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <span className="flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <Truck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                {freeShippingRemaining > 0 ? (
                  <span className="tabular">
                    {t.cart.freeShippingRemaining.replace(
                      '{amount}',
                      formatEur(freeShippingRemaining, lang)
                    )}
                  </span>
                ) : (
                  <span
                    className="font-medium"
                    style={{ color: isEvening ? '#E8B968' : 'var(--text-primary)' }}
                  >
                    {t.cart.freeShippingUnlocked}
                  </span>
                )}
              </span>
              <span className="tabular text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {Math.round(freeShippingProgress)}%
              </span>
            </div>

            <div
              className="mt-2.5 h-[2px] w-full overflow-hidden"
              style={{ backgroundColor: 'var(--border-strong)' }}
            >
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${freeShippingProgress}%`,
                  backgroundColor: isEvening ? '#E8B968' : '#1C1B1A',
                  transitionTimingFunction: 'var(--ease-out)',
                }}
              />
            </div>
          </div>
        )}

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <h3
                className="font-editorial text-[26px] font-normal"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.cart.emptyTitle}
              </h3>
              <p
                className="mt-2 max-w-[260px] text-[13px] leading-relaxed font-light"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.cart.emptyDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate('/#catalog');
                  setTimeout(() => {
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }, 80);
                }}
                className="press-scale cursor-pointer mt-6 rounded-sm px-6 py-3 text-[11px] font-medium tracking-[0.1em] uppercase"
                style={{
                  backgroundColor: 'var(--btn-primary-bg)',
                  color: 'var(--btn-primary-text)',
                }}
              >
                {t.cart.browseCta}
              </button>
            </div>
          ) : (
            <ul className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const finish =
                  product.finishes.find((f) => f.id === item.finishId) ?? product.finishes[0];

                return (
                  <li
                    key={`${item.productId}-${item.finishId}`}
                    className="flex gap-4 py-5 first:pt-1"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={closeCart}
                      className="h-24 w-20 shrink-0 overflow-hidden border"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-hairline)',
                      }}
                    >
                      <img
                        src={product.cardImage}
                        alt={product.name[lang]}
                        className={`h-full w-full ${
                          product.cardImageKind === 'studio'
                            ? 'object-contain p-1.5'
                            : 'object-cover'
                        }`}
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={closeCart}
                            className="font-editorial text-[19px] leading-snug font-normal hover:opacity-75"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {product.name[lang]}
                          </Link>
                          <div className="mt-1 flex items-center gap-1.5">
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-black/15"
                              style={{ backgroundColor: finish.swatchHex }}
                            />
                            <span
                              className="text-[11px]"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {finish.name[lang]}
                            </span>
                          </div>
                        </div>

                        <span
                          className="tabular text-[13px] font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {formatEur(product.priceEur * item.quantity, lang)}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        {/* Quantity Stepper */}
                        <div
                          className="inline-flex items-center border"
                          style={{ borderColor: 'var(--border-hairline)' }}
                        >
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.finishId, -1)}
                            aria-label="Decrease quantity"
                            className="press-scale cursor-pointer flex h-7 w-7 items-center justify-center transition-colors hover:bg-[var(--bg-card)]"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            <Minus className="h-3 w-3" strokeWidth={1.6} />
                          </button>
                          <span
                            className="tabular flex h-7 w-8 items-center justify-center text-[12px] font-medium"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.finishId, 1)}
                            aria-label="Increase quantity"
                            className="press-scale cursor-pointer flex h-7 w-7 items-center justify-center transition-colors hover:bg-[var(--bg-card)]"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            <Plus className="h-3 w-3" strokeWidth={1.6} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.finishId)}
                          className="cursor-pointer inline-flex items-center gap-1 text-[11px] tracking-[0.06em] uppercase transition-opacity hover:opacity-70"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <Trash2 className="h-3 w-3" strokeWidth={1.5} />
                          <span>{t.cart.remove}</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer — Promo Code + Totals + Checkout Button */}
        {cart.length > 0 && (
          <div
            className="border-t px-6 py-5"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            {/* Promo Code Field */}
            {promoCode ? (
              <div
                className="mb-4 flex items-center justify-between border px-3 py-2 text-[12px]"
                style={{
                  borderColor: isEvening ? 'rgba(232, 185, 104, 0.4)' : 'var(--border-strong)',
                  backgroundColor: 'var(--bg-page)',
                }}
              >
                <span
                  className="inline-flex items-center gap-2 font-medium"
                  style={{ color: isEvening ? '#E8B968' : 'var(--text-primary)' }}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{t.cart.promoApplied}</span>
                </span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="cursor-pointer text-[11px] underline underline-offset-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t.cart.promoRemove}
                </button>
              </div>
            ) : (
              <form onSubmit={handlePromoSubmit} className="mb-4">
                <div className="flex">
                  <div className="relative flex-1">
                    <Tag
                      className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2"
                      style={{ color: 'var(--text-muted)' }}
                      strokeWidth={1.5}
                    />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError(false);
                      }}
                      placeholder={t.cart.promoPlaceholder}
                      className="w-full rounded-none border border-r-0 py-2 pr-3 pl-9 text-[12px] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: promoError ? '#B91C1C' : 'var(--border-strong)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="press-scale cursor-pointer shrink-0 rounded-none border px-4 text-[11px] font-medium tracking-[0.08em] uppercase"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-page)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {t.cart.promoApply}
                  </button>
                </div>
                {promoError && (
                  <p className="mt-1.5 text-[11px]" style={{ color: '#C2410C' }}>
                    {t.cart.promoInvalid}
                  </p>
                )}
              </form>
            )}

            {/* Summary Breakdown */}
            <div className="space-y-2 text-[13px]">
              <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                <span>{t.cart.subtotal}</span>
                <span className="tabular">{formatEur(cartSubtotal, lang)}</span>
              </div>

              {discountAmount > 0 && (
                <div
                  className="flex justify-between"
                  style={{ color: isEvening ? '#E8B968' : 'var(--text-primary)' }}
                >
                  <span>{t.cart.discount}</span>
                  <span className="tabular">−{formatEur(discountAmount, lang)}</span>
                </div>
              )}

              <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                <span>{t.cart.shipping}</span>
                <span className="tabular">
                  {shippingCost === 0 ? t.cart.shippingFree : formatEur(shippingCost, lang)}
                </span>
              </div>

              <div
                className="flex justify-between border-t pt-3 text-[15px] font-medium"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                <span>{t.cart.total}</span>
                <span className="tabular">{formatEur(cartTotal, lang)}</span>
              </div>
            </div>

            {/* Proceed to Checkout */}
            <button
              type="button"
              onClick={handleCheckout}
              className="press-scale group cursor-pointer mt-5 flex w-full items-center justify-center gap-2.5 rounded-sm py-3.5 text-[12px] font-medium tracking-[0.12em] uppercase"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-text)',
              }}
            >
              <span>{t.cart.checkoutCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
