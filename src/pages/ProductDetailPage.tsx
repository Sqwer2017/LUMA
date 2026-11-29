import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Heart,
  Moon,
  Sparkles,
  Sun,
  Truck,
} from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { CATEGORY_LABELS, MATERIAL_LABELS, formatEur } from '../i18n/translations';
import { useStore } from '../context/StoreContext';
import type { KelvinTemp } from '../types';
import { Reveal } from '../components/Motion';

const KELVIN_GLOW_MAP: Record<
  KelvinTemp,
  {
    core: string;
    mid: string;
    outer: string;
    swatch: string;
  }
> = {
  2700: {
    core: 'rgba(232, 185, 104, 0.72)',
    mid: 'rgba(232, 185, 104, 0.30)',
    outer: 'rgba(210, 152, 66, 0.08)',
    swatch: '#E8B968',
  },
  3000: {
    core: 'rgba(246, 222, 168, 0.66)',
    mid: 'rgba(242, 212, 154, 0.26)',
    outer: 'rgba(226, 194, 134, 0.07)',
    swatch: '#F2D69B',
  },
  4000: {
    core: 'rgba(242, 245, 248, 0.62)',
    mid: 'rgba(222, 230, 238, 0.24)',
    outer: 'rgba(198, 210, 222, 0.06)',
    swatch: '#E8EDF2',
  },
};

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, theme, addToCart, isFavorite, toggleFavorite } = useStore();

  const product = slug ? getProductBySlug(slug) : undefined;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedFinishId, setSelectedFinishId] = useState('');
  const [stageMode, setStageMode] = useState<'day' | 'evening'>(
    theme === 'evening' ? 'evening' : 'day'
  );
  const [kelvin, setKelvin] = useState<KelvinTemp>(2700);
  const [openAccordion, setOpenAccordion] = useState<string | null>('dimensions');
  const [justAdded, setJustAdded] = useState(false);

  // Reset local state when navigating between products
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActiveImageIdx(0);
    setSelectedFinishId(product?.finishes[0]?.id ?? '');
    setStageMode(theme === 'evening' ? 'evening' : 'day');
    setOpenAccordion('dimensions');
    setJustAdded(false);
  }, [slug, product?.id]);

  // Sync stage mode when user toggles global theme while on product page
  useEffect(() => {
    setStageMode(theme);
  }, [theme]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [product]);

  if (!product) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="font-editorial text-[40px]" style={{ color: 'var(--text-primary)' }}>
          {t.product.notFoundTitle}
        </h1>
        <Link
          to="/"
          className="press-scale mt-6 inline-flex items-center gap-2 rounded-sm px-6 py-3 text-[12px] font-medium tracking-[0.1em] uppercase"
          style={{
            backgroundColor: 'var(--btn-primary-bg)',
            color: 'var(--btn-primary-text)',
          }}
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          {t.product.notFoundCta}
        </Link>
      </main>
    );
  }

  const activeImage = product.images[activeImageIdx] ?? product.images[0];
  const selectedFinish =
    product.finishes.find((f) => f.id === selectedFinishId) ?? product.finishes[0];
  const fav = isFavorite(product.id);
  const isStageEvening = stageMode === 'evening';
  const glow = KELVIN_GLOW_MAP[kelvin];

  // If slide 0 is studio cutout and product has a dedicated real dark-lit evening photo,
  // smoothly crossfade into it when Evening mode is active!
  const hasRealEveningCrossfade = Boolean(product.eveningImage && activeImageIdx === 0);

  const handleAddToCart = () => {
    addToCart(product.id, selectedFinish.id, true);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const viewKindLabel = (kind: string) => {
    if (kind === 'interior') return t.product.viewInterior;
    if (kind === 'evening') return t.product.viewEvening;
    if (kind === 'dimensions') return t.product.viewDimensions;
    return t.product.viewStudio;
  };

  const kelvinLabels: Record<KelvinTemp, string> = {
    2700: t.product.kelvin2700,
    3000: t.product.kelvin3000,
    4000: t.product.kelvin4000,
  };

  const accordions = [
    {
      id: 'dimensions',
      title: t.product.accordionDimensions,
      content: (
        <div className="space-y-2.5 text-[14px] leading-[1.7] font-light">
          <p>{product.specs.dimensions[lang]}</p>
          <p>{product.specs.lightSource[lang]}</p>
          <p className="tabular text-[12px] tracking-[0.06em] uppercase" style={{ color: 'var(--text-muted)' }}>
            {lang === 'ru' ? 'Вес' : 'Weight'}: {product.specs.weight}
          </p>
        </div>
      ),
    },
    {
      id: 'materials',
      title: t.product.accordionMaterials,
      content: (
        <p className="text-[14px] leading-[1.7] font-light">
          {product.specs.materialsAndCare[lang]}
        </p>
      ),
    },
    {
      id: 'shipping',
      title: t.product.accordionShipping,
      content: (
        <p className="text-[14px] leading-[1.7] font-light">
          {product.specs.shipping[lang]}
        </p>
      ),
    },
  ];

  return (
    <main className="page-enter">
      {/* Top Breadcrumb Bar */}
      <div
        className="border-b"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <Link
            to="/#catalog"
            className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] uppercase transition-opacity hover:opacity-70"
            style={{ color: 'var(--text-secondary)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{t.product.backToCatalog}</span>
          </Link>

          <span
            className="text-[11px] tracking-[0.12em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            {CATEGORY_LABELS[product.category][lang]}
          </span>
        </div>
      </div>

      {/* Main 2-Column Product Showcase */}
      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT — Gallery + Day / Evening Interactive Studio */}
          <div className="lg:col-span-7">
            <div
              className="relative aspect-[4/5] max-h-[760px] w-full overflow-hidden border transition-colors duration-700"
              style={{
                backgroundColor: isStageEvening ? '#151413' : '#F2EFE9',
                borderColor: isStageEvening ? '#2B2825' : 'var(--border-hairline)',
                transitionTimingFunction: 'var(--ease-light)',
              }}
            >
              {/* Seamless Ambient Wall Wash behind Studio Object in Evening Mode */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-700"
                style={{
                  opacity: isStageEvening ? 1 : 0,
                  background: `radial-gradient(circle at ${activeImage.glowOrigin.x}% ${activeImage.glowOrigin.y}%, ${glow.mid} 0%, ${glow.outer} 44%, transparent 76%)`,
                  transition: 'opacity 700ms var(--ease-light), background 450ms ease',
                }}
              />

              {/* Primary Product Image */}
              <img
                src={activeImage.src}
                alt={activeImage.alt[lang]}
                className={`absolute inset-0 z-[2] h-full w-full transition-all duration-700 ${
                  activeImage.kind === 'studio' && activeImage.src.endsWith('.png')
                    ? 'object-contain p-8 pb-20 sm:p-12 sm:pb-24'
                    : activeImage.kind === 'dimensions'
                    ? 'object-contain p-6 bg-white'
                    : 'object-cover object-center'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-light)',
                  opacity: hasRealEveningCrossfade && isStageEvening ? 0 : 1,
                  filter:
                    isStageEvening && activeImage.kind !== 'evening'
                      ? 'brightness(0.75) contrast(1.06)'
                      : 'brightness(1)',
                }}
              />

              {/* Optional Real Evening Photograph Crossfade (Kuro, Stela V) */}
              {hasRealEveningCrossfade && product.eveningImage && (
                <img
                  src={product.eveningImage}
                  alt={`${product.name[lang]} evening lighting`}
                  className="pointer-events-none absolute inset-0 z-[3] h-full w-full object-cover object-center transition-opacity duration-700"
                  style={{
                    opacity: isStageEvening ? 1 : 0,
                    transitionTimingFunction: 'var(--ease-light)',
                  }}
                />
              )}

              {/* Seamless Full-Bleed Lampshade Glow Overlay in Evening Mode (zero bounding-box seams) */}
              {activeImage.kind !== 'dimensions' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[4] transition-opacity duration-700"
                  style={{
                    opacity: isStageEvening ? 1 : 0,
                    background: `radial-gradient(circle at ${activeImage.glowOrigin.x}% ${activeImage.glowOrigin.y}%, ${glow.core} 0%, ${glow.mid} 24%, ${glow.outer} 48%, transparent 72%)`,
                    mixBlendMode: 'screen',
                    transition: 'opacity 700ms var(--ease-light), background 400ms ease',
                  }}
                />
              )}

              {/* Top-Left Live Simulation Badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-2 rounded-sm border px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] uppercase backdrop-blur-md transition-colors duration-500"
                  style={{
                    borderColor: isStageEvening
                      ? 'rgba(232, 185, 104, 0.35)'
                      : 'rgba(28, 27, 26, 0.12)',
                    backgroundColor: isStageEvening
                      ? 'rgba(21, 20, 19, 0.72)'
                      : 'rgba(250, 249, 246, 0.84)',
                    color: isStageEvening ? '#E8B968' : '#736F6A',
                  }}
                >
                  <Sparkles className="h-3 w-3" strokeWidth={1.6} />
                  <span>
                    {isStageEvening ? `${kelvin}K · ${t.product.eveningView}` : t.product.eveningHint}
                  </span>
                </span>
              </div>

              {/* Floating Day / Evening & Color Temperature Controls directly over the photo */}
              <div className="absolute right-4 bottom-4 left-4 z-10 flex flex-wrap items-center justify-between gap-2.5">
                {/* Day / Evening Toggle */}
                <div
                  className="inline-flex items-center rounded-sm border p-0.5 backdrop-blur-md"
                  style={{
                    borderColor: isStageEvening
                      ? 'rgba(244, 241, 234, 0.2)'
                      : 'rgba(28, 27, 26, 0.14)',
                    backgroundColor: isStageEvening
                      ? 'rgba(21, 20, 19, 0.8)'
                      : 'rgba(250, 249, 246, 0.88)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setStageMode('day')}
                    className="press-scale cursor-pointer inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors"
                    style={{
                      backgroundColor: !isStageEvening ? '#1C1B1A' : 'transparent',
                      color: !isStageEvening ? '#FAF9F6' : '#A6A097',
                    }}
                  >
                    <Sun className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{t.product.dayView}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStageMode('evening')}
                    className="press-scale cursor-pointer inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors"
                    style={{
                      backgroundColor: isStageEvening ? '#E8B968' : 'transparent',
                      color: isStageEvening ? '#151413' : '#736F6A',
                    }}
                  >
                    <Moon className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{t.product.eveningView}</span>
                  </button>
                </div>

                {/* Color Temperature Selector (2700K Warm / 3000K Soft / 4000K Neutral) */}
                <div
                  className="inline-flex items-center gap-1 rounded-sm border p-0.5 backdrop-blur-md transition-all duration-350"
                  style={{
                    opacity: isStageEvening ? 1 : 0.45,
                    borderColor: isStageEvening
                      ? 'rgba(232, 185, 104, 0.32)'
                      : 'rgba(28, 27, 26, 0.12)',
                    backgroundColor: isStageEvening
                      ? 'rgba(21, 20, 19, 0.82)'
                      : 'rgba(250, 249, 246, 0.86)',
                  }}
                >
                  {([2700, 3000, 4000] as KelvinTemp[]).map((temp) => {
                    const active = kelvin === temp;
                    const swatch = KELVIN_GLOW_MAP[temp].swatch;
                    return (
                      <button
                        key={temp}
                        type="button"
                        onClick={() => {
                          setKelvin(temp);
                          if (!isStageEvening) setStageMode('evening');
                        }}
                        className="press-scale cursor-pointer inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-[11px] font-medium tabular transition-colors"
                        style={{
                          backgroundColor:
                            active && isStageEvening
                              ? 'rgba(232, 185, 104, 0.18)'
                              : 'transparent',
                          color:
                            active && isStageEvening
                              ? '#FAF9F6'
                              : isStageEvening
                              ? '#9A948C'
                              : '#736F6A',
                        }}
                      >
                        <span
                          className="h-2 w-2 rounded-full border border-black/15"
                          style={{ backgroundColor: swatch }}
                        />
                        <span className="hidden sm:inline">{kelvinLabels[temp]}</span>
                        <span className="sm:hidden">{temp}K</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Thumbnail Strip (when multiple photos exist) */}
            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {product.images.map((img, idx) => {
                  const active = idx === activeImageIdx;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className="group cursor-pointer flex flex-col text-left focus:outline-none"
                    >
                      <div
                        className="aspect-[4/5] w-full overflow-hidden border transition-colors"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          borderColor: active
                            ? 'var(--text-primary)'
                            : 'var(--border-hairline)',
                        }}
                      >
                        <img
                          src={img.src}
                          alt={img.alt[lang]}
                          className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                            img.kind === 'studio' && img.src.endsWith('.png')
                              ? 'object-contain p-2'
                              : 'object-cover'
                          }`}
                        />
                      </div>
                      <span
                        className="mt-1.5 text-[10px] tracking-[0.08em] uppercase"
                        style={{
                          color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                        }}
                      >
                        {viewKindLabel(img.kind)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT — Purchase Controls, Swatches & Accordions */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              {/* Material tags */}
              <div className="flex flex-wrap items-center gap-2">
                {product.materials.map((mat) => (
                  <span
                    key={mat}
                    className="rounded-sm border px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] uppercase"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {MATERIAL_LABELS[mat][lang]}
                  </span>
                ))}
              </div>

              {/* Title & Subtitle */}
              <h1
                className="font-editorial mt-4 text-[40px] leading-[1.06] font-normal sm:text-[48px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {product.name[lang]}
              </h1>
              <p
                className="mt-2 text-[14px] font-light"
                style={{ color: 'var(--text-secondary)' }}
              >
                {product.subtitle[lang]}
              </p>

              {/* Price & Live SKU */}
              <div
                className="mt-6 flex items-baseline justify-between border-y py-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <span
                  className="tabular text-[26px] font-medium tracking-[-0.01em]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {formatEur(product.priceEur, lang)}
                </span>
                <span
                  className="tabular text-[11px] tracking-[0.12em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {t.product.skuLabel}:{' '}
                  <strong className="font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {selectedFinish.sku}
                  </strong>
                </span>
              </div>

              {/* Description */}
              <p
                className="mt-6 text-[14px] leading-[1.75] font-light"
                style={{ color: 'var(--text-secondary)' }}
              >
                {product.description[lang]}
              </p>

              {/* Finish Swatches */}
              <div className="mt-7">
                <div className="flex items-center justify-between text-[12px]">
                  <span
                    className="tracking-[0.1em] uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {t.product.finishLabel}
                  </span>
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    {selectedFinish.name[lang]}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  {product.finishes.map((finish) => {
                    const active = finish.id === selectedFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setSelectedFinishId(finish.id)}
                        title={finish.name[lang]}
                        aria-label={finish.name[lang]}
                        aria-pressed={active}
                        className="press-scale cursor-pointer relative flex h-10 w-10 items-center justify-center rounded-full border transition-all"
                        style={{
                          borderColor: active ? 'var(--text-primary)' : 'var(--border-hairline)',
                          padding: '3px',
                        }}
                      >
                        <span
                          className="h-full w-full rounded-full border border-black/10"
                          style={{ backgroundColor: finish.swatchHex }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary Actions: Add to Cart + Save */}
              <div className="mt-8 flex gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="press-scale cursor-pointer flex flex-1 items-center justify-center gap-2 rounded-sm px-6 py-4 text-[12px] font-medium tracking-[0.12em] uppercase"
                  style={{
                    backgroundColor: 'var(--btn-primary-bg)',
                    color: 'var(--btn-primary-text)',
                  }}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.8} />
                      <span>{t.product.addedToCart}</span>
                    </>
                  ) : (
                    <span>
                      {t.product.addToCart} — {formatEur(product.priceEur, lang)}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavorite(product.id)}
                  aria-label={fav ? t.product.savedInFavorites : t.product.saveToFavorites}
                  className="press-scale cursor-pointer inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-sm border transition-colors"
                  style={{
                    borderColor: fav ? 'var(--text-primary)' : 'var(--border-strong)',
                    color: fav && theme === 'evening' ? '#E8B968' : 'var(--text-primary)',
                  }}
                >
                  <Heart
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.6}
                    fill={fav ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              {/* Quiet Stock & Delivery Notes */}
              <div
                className="mt-5 space-y-2 border p-4 text-[12px] font-light"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <p className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: theme === 'evening' ? '#E8B968' : '#1C1B1A' }}
                  />
                  <span>{t.product.inStock}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Truck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                  <span>{t.product.freeShippingNote}</span>
                </p>
              </div>

              {/* Accordions: Dimensions, Materials & Care, Shipping */}
              <div
                className="mt-8 border-t"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {accordions.map((item) => {
                  const isOpen = openAccordion === item.id;
                  return (
                    <div
                      key={item.id}
                      className="border-b"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? null : item.id)}
                        className="cursor-pointer flex w-full items-center justify-between py-4 text-left"
                      >
                        <span
                          className="text-[12px] font-medium tracking-[0.1em] uppercase"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.title}
                        </span>
                        <ChevronDown
                          className="h-4 w-4 transition-transform duration-300"
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            color: 'var(--text-secondary)',
                            transitionTimingFunction: 'var(--ease-out)',
                          }}
                          strokeWidth={1.5}
                        />
                      </button>

                      <div className="accordion-panel" data-open={isOpen}>
                        <div className="accordion-inner">
                          <div className="pb-5" style={{ color: 'var(--text-secondary)' }}>
                            {item.content}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Companion Objects */}
      <section
        className="border-t py-16 sm:py-20"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p
              className="text-[11px] font-medium tracking-[0.18em] uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.product.relatedEyebrow}
            </p>
            <h2
              className="font-editorial mt-2 text-[34px] font-normal"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.product.relatedHeading}
            </h2>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {relatedProducts.map((rel, idx) => (
              <Reveal key={rel.id} delayMs={idx * 70}>
                <Link to={`/product/${rel.slug}`} className="group block">
                  <div
                    className="aspect-[4/5] w-full overflow-hidden border"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <img
                      src={rel.cardImage}
                      alt={rel.name[lang]}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                        rel.cardImageKind === 'studio'
                          ? 'object-contain p-5'
                          : 'object-cover'
                      }`}
                      style={{ transitionTimingFunction: 'var(--ease-out)' }}
                    />
                  </div>
                  <div className="mt-3.5 flex items-baseline justify-between gap-2">
                    <h3
                      className="font-editorial text-[21px] font-normal"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {rel.name[lang]}
                    </h3>
                    <span
                      className="tabular text-[13px] font-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {formatEur(rel.priceEur, lang)}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
