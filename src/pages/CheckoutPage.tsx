import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Check, Lock, ShieldCheck, Truck } from 'lucide-react';
import { getProductById } from '../data/products';
import { formatEur } from '../i18n/translations';
import { useStore } from '../context/StoreContext';

interface ConfirmedOrder {
  orderNumber: string;
  fullName: string;
  email: string;
  totalEur: number;
  itemCount: number;
}

export function CheckoutPage() {
  const {
    lang,
    t,
    theme,
    cart,
    cartCount,
    cartSubtotal,
    discountAmount,
    shippingCost,
    cartTotal,
    clearCart,
  } = useStore();

  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);
  const isEvening = theme === 'evening';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const schema = useMemo(
    () =>
      z.object({
        fullName: z.string().trim().min(2, t.checkout.errors.fullName),
        email: z.string().trim().email(t.checkout.errors.email),
        phone: z.string().trim().min(7, t.checkout.errors.phone),
        address: z.string().trim().min(4, t.checkout.errors.address),
        city: z.string().trim().min(2, t.checkout.errors.city),
        postalCode: z.string().trim().min(3, t.checkout.errors.postalCode),
        country: z.string().trim().min(2, t.checkout.errors.country),
        cardNumber: z
          .string()
          .transform((val) => val.replace(/\s+/g, ''))
          .refine((val) => /^\d{16}$/.test(val), t.checkout.errors.cardNumber),
        expiry: z
          .string()
          .trim()
          .refine((val) => /^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(val), t.checkout.errors.expiry),
        cvc: z
          .string()
          .trim()
          .refine((val) => /^\d{3,4}$/.test(val), t.checkout.errors.cvc),
      }),
    [t]
  );

  type CheckoutFormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      country: lang === 'ru' ? 'Дания' : 'Denmark',
    },
  });

  const onSubmit = async (data: CheckoutFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    setConfirmed({
      orderNumber: 'SLV-4821',
      fullName: data.fullName,
      email: data.email,
      totalEur: cartTotal,
      itemCount: cartCount,
    });
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Order Confirmation Screen
  if (confirmed) {
    return (
      <main className="page-enter mx-auto flex min-h-[72vh] max-w-[720px] flex-col items-center justify-center px-5 py-20 text-center">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-full border"
          style={{
            borderColor: isEvening ? 'rgba(232, 185, 104, 0.55)' : 'var(--text-primary)',
            backgroundColor: isEvening ? 'rgba(232, 185, 104, 0.12)' : 'var(--bg-card)',
            color: isEvening ? '#E8B968' : 'var(--text-primary)',
          }}
        >
          <Check className="h-6 w-6" strokeWidth={1.6} />
        </div>

        <p
          className="mt-6 text-[11px] font-medium tracking-[0.2em] uppercase"
          style={{ color: isEvening ? '#E8B968' : 'var(--text-secondary)' }}
        >
          {t.checkout.confirmedBadge}
        </p>

        <h1
          className="font-editorial tabular mt-3 text-[40px] leading-tight font-normal sm:text-[52px]"
          style={{ color: 'var(--text-primary)' }}
        >
          {t.checkout.confirmedTitle}
        </h1>

        <p
          className="mt-4 max-w-[520px] text-[15px] leading-[1.7] font-light"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t.checkout.confirmedSubtitle
            .replace('{name}', confirmed.fullName)
            .replace('{email}', confirmed.email)}
        </p>

        <div
          className="mt-8 w-full max-w-[460px] border p-6 text-left"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center justify-between text-[13px]">
            <span style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ru' ? 'Номер заказа' : 'Order Reference'}
            </span>
            <span className="tabular font-medium" style={{ color: 'var(--text-primary)' }}>
              #{confirmed.orderNumber}
            </span>
          </div>
          <div
            className="mt-3 flex items-center justify-between border-t pt-3 text-[13px]"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <span style={{ color: 'var(--text-secondary)' }}>
              {lang === 'ru' ? 'Позиций' : 'Objects'}
            </span>
            <span className="tabular font-medium" style={{ color: 'var(--text-primary)' }}>
              {confirmed.itemCount}
            </span>
          </div>
          <div
            className="mt-3 flex items-center justify-between border-t pt-3 text-[14px] font-medium"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <span style={{ color: 'var(--text-primary)' }}>{t.cart.total}</span>
            <span className="tabular" style={{ color: isEvening ? '#E8B968' : 'var(--text-primary)' }}>
              {formatEur(confirmed.totalEur, lang)}
            </span>
          </div>
          <p
            className="mt-4 flex items-center gap-2 border-t pt-4 text-[12px] font-light"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <Truck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            <span>{t.checkout.confirmedDelivery}</span>
          </p>
        </div>

        <Link
          to="/"
          className="press-scale mt-9 inline-flex items-center gap-2 rounded-sm px-7 py-3.5 text-[12px] font-medium tracking-[0.1em] uppercase"
          style={{
            backgroundColor: 'var(--btn-primary-bg)',
            color: 'var(--btn-primary-text)',
          }}
        >
          {t.checkout.confirmedCta}
        </Link>
      </main>
    );
  }

  // Empty Cart Guard
  if (cart.length === 0) {
    return (
      <main className="page-enter mx-auto flex min-h-[65vh] max-w-[600px] flex-col items-center justify-center px-5 py-20 text-center">
        <h1 className="font-editorial text-[38px] font-normal" style={{ color: 'var(--text-primary)' }}>
          {t.checkout.emptyCartTitle}
        </h1>
        <p className="mt-3 text-[14px] font-light" style={{ color: 'var(--text-secondary)' }}>
          {t.checkout.emptyCartDesc}
        </p>
        <Link
          to="/#catalog"
          className="press-scale mt-7 rounded-sm px-7 py-3.5 text-[12px] font-medium tracking-[0.1em] uppercase"
          style={{
            backgroundColor: 'var(--btn-primary-bg)',
            color: 'var(--btn-primary-text)',
          }}
        >
          {t.cart.browseCta}
        </Link>
      </main>
    );
  }

  const inputBaseClass =
    'mt-1.5 w-full rounded-none border px-3.5 py-2.5 text-[14px] font-light transition-colors focus:outline-none';

  return (
    <main className="page-enter">
      {/* Top Bar */}
      <div className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] uppercase transition-opacity hover:opacity-70"
            style={{ color: 'var(--text-secondary)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{t.checkout.backToShop}</span>
          </Link>

          <span
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.1em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            <Lock className="h-3 w-3" strokeWidth={1.6} />
            <span>SSL Demo</span>
          </span>
        </div>
      </div>

      <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-10">
          <p
            className="text-[11px] font-medium tracking-[0.18em] uppercase"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.checkout.eyebrow}
          </p>
          <h1
            className="font-editorial mt-2 text-[40px] leading-tight font-normal sm:text-[48px]"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.checkout.heading}
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left — Validated Form (react-hook-form + zod) */}
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10 lg:col-span-7">
            {/* Contact */}
            <fieldset className="space-y-4">
              <legend
                className="w-full border-b pb-3 text-[12px] font-medium tracking-[0.14em] uppercase"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                01 · {t.checkout.contactSection}
              </legend>

              <div>
                <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                  {t.checkout.fullName}
                </label>
                <input
                  {...register('fullName')}
                  placeholder="Freja Lindholm"
                  className={inputBaseClass}
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: errors.fullName ? '#C2410C' : 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.fullName && (
                  <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {t.checkout.email}
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="freja@atelier.dk"
                    className={inputBaseClass}
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: errors.email ? '#C2410C' : 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {t.checkout.phone}
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    placeholder="+45 32 10 48 21"
                    className={`${inputBaseClass} tabular`}
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: errors.phone ? '#C2410C' : 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Delivery Address */}
            <fieldset className="space-y-4">
              <legend
                className="w-full border-b pb-3 text-[12px] font-medium tracking-[0.14em] uppercase"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                02 · {t.checkout.shippingSection}
              </legend>

              <div>
                <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                  {t.checkout.address}
                </label>
                <input
                  {...register('address')}
                  placeholder="Bredgade 45, 2. tv"
                  className={inputBaseClass}
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: errors.address ? '#C2410C' : 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.address && (
                  <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                    {errors.address.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {t.checkout.city}
                  </label>
                  <input
                    {...register('city')}
                    placeholder="Copenhagen"
                    className={inputBaseClass}
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: errors.city ? '#C2410C' : 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.city && (
                    <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                      {errors.city.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {t.checkout.postalCode}
                  </label>
                  <input
                    {...register('postalCode')}
                    placeholder="1260"
                    className={`${inputBaseClass} tabular`}
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: errors.postalCode ? '#C2410C' : 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.postalCode && (
                    <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                      {errors.postalCode.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {t.checkout.country}
                  </label>
                  <input
                    {...register('country')}
                    className={inputBaseClass}
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: errors.country ? '#C2410C' : 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.country && (
                    <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                      {errors.country.message}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Payment Details */}
            <fieldset className="space-y-4">
              <legend
                className="w-full border-b pb-3 text-[12px] font-medium tracking-[0.14em] uppercase"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                03 · {t.checkout.paymentSection}
              </legend>

              <div>
                <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                  {t.checkout.cardNumber}
                </label>
                <input
                  {...register('cardNumber')}
                  placeholder="4242 4242 4242 4242"
                  className={`${inputBaseClass} tabular`}
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: errors.cardNumber ? '#C2410C' : 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.cardNumber && (
                  <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                    {errors.cardNumber.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {t.checkout.expiry}
                  </label>
                  <input
                    {...register('expiry')}
                    placeholder="09/28"
                    className={`${inputBaseClass} tabular`}
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: errors.expiry ? '#C2410C' : 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.expiry && (
                    <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                      {errors.expiry.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {t.checkout.cvc}
                  </label>
                  <input
                    {...register('cvc')}
                    placeholder="482"
                    className={`${inputBaseClass} tabular`}
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: errors.cvc ? '#C2410C' : 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.cvc && (
                    <p className="mt-1 text-[11px]" style={{ color: '#C2410C' }}>
                      {errors.cvc.message}
                    </p>
                  )}
                </div>
              </div>

              <p
                className="flex items-center gap-2 text-[12px] font-light"
                style={{ color: 'var(--text-muted)' }}
              >
                <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{t.checkout.demoNotice}</span>
              </p>
            </fieldset>

            <button
              type="submit"
              disabled={isSubmitting}
              className="press-scale cursor-pointer w-full rounded-sm py-4 text-[12px] font-medium tracking-[0.14em] uppercase disabled:opacity-60"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-text)',
              }}
            >
              {isSubmitting
                ? t.checkout.processing
                : `${t.checkout.placeOrder} — ${formatEur(cartTotal, lang)}`}
            </button>
          </form>

          {/* Right — Order Summary */}
          <aside className="lg:col-span-5">
            <div
              className="border p-6 sm:p-8 lg:sticky lg:top-24"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <h2
                className="font-editorial text-[28px] font-normal"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.checkout.orderSummary}
              </h2>

              <ul
                className="mt-6 divide-y border-y"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  const finish =
                    product.finishes.find((f) => f.id === item.finishId) ?? product.finishes[0];
                  return (
                    <li
                      key={`${item.productId}-${item.finishId}`}
                      className="flex items-center gap-4 py-4"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <div
                        className="h-16 w-14 shrink-0 overflow-hidden border"
                        style={{
                          backgroundColor: 'var(--bg-page)',
                          borderColor: 'var(--border-hairline)',
                        }}
                      >
                        <img
                          src={product.cardImage}
                          alt={product.name[lang]}
                          className={`h-full w-full ${
                            product.cardImageKind === 'studio'
                              ? 'object-contain p-1'
                              : 'object-cover'
                          }`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className="font-editorial truncate text-[18px] leading-tight"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {product.name[lang]}
                        </p>
                        <p className="mt-0.5 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                          {finish.name[lang]} · ×{item.quantity}
                        </p>
                      </div>
                      <span
                        className="tabular text-[13px] font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {formatEur(product.priceEur * item.quantity, lang)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 space-y-2.5 text-[13px]">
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
                  className="flex justify-between border-t pt-3.5 text-[16px] font-medium"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span>{t.cart.total}</span>
                  <span className="tabular">{formatEur(cartTotal, lang)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
