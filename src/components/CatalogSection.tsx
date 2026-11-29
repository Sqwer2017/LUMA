import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Check, Heart, Plus, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORY_LABELS, MATERIAL_LABELS, formatEur } from '../i18n/translations';
import { useStore } from '../context/StoreContext';
import type { CategorySlug, MaterialType, Product } from '../types';
import { Reveal } from './Motion';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORIES: CategorySlug[] = [
  'table-lamps',
  'floor-lamps',
  'pendant-lights',
  'wall-sconces',
];

const MATERIALS: MaterialType[] = ['Brass', 'Ceramic', 'Opal Glass', 'Oak'];

interface CatalogSectionProps {
  category: CategorySlug | null;
  material: MaterialType | null;
  sort: SortOption;
  onCategoryChange: (cat: CategorySlug | null) => void;
  onMaterialChange: (mat: MaterialType | null) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { lang, t, theme, addToCart, isFavorite, toggleFavorite } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const fav = isFavorite(product.id);
  const isEvening = theme === 'evening';

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, product.finishes[0].id, true);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const primaryMaterial = product.materials[0];

  return (
    <Reveal delayMs={(index % 3) * 65}>
      <article className="group flex flex-col">
        <Link
          to={`/product/${product.slug}`}
          className="relative block aspect-[4/5] w-full overflow-hidden border transition-colors duration-300"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {/* Subtle ambient glow behind studio lamps when global Evening Light is ON */}
          {isEvening && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-700"
              style={{
                background:
                  'radial-gradient(circle at 50% 32%, rgba(232, 185, 104, 0.16) 0%, rgba(232, 185, 104, 0.04) 44%, transparent 72%)',
              }}
            />
          )}

          {/* Product Photography (4:5 uniform frame + smooth scale-105 hover) */}
          <img
            src={product.cardImage}
            alt={product.name[lang]}
            loading="lazy"
            className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
              product.cardImageKind === 'studio'
                ? 'object-contain p-4 sm:p-6'
                : 'object-cover object-center'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-out)',
              filter:
                isEvening && product.cardImageKind === 'interior'
                  ? 'brightness(0.84) contrast(1.03)'
                  : undefined,
            }}
          />

          {/* Top-left New badge (minimalist, monochrome) */}
          {product.isNew && (
            <span
              className="absolute top-3.5 left-3.5 rounded-sm border px-2 py-0.5 text-[10px] font-medium tracking-[0.12em] uppercase backdrop-blur-sm"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: isEvening ? 'rgba(21, 20, 19, 0.72)' : 'rgba(250, 249, 246, 0.85)',
                color: 'var(--text-primary)',
              }}
            >
              {t.catalog.newBadge}
            </span>
          )}

          {/* Top-right Favorite Heart */}
          <button
            type="button"
            onClick={handleFavorite}
            aria-label={fav ? t.product.savedInFavorites : t.product.saveToFavorites}
            className="press-scale cursor-pointer absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-sm border backdrop-blur-sm transition-all duration-200"
            style={{
              borderColor: fav ? 'var(--text-primary)' : 'var(--border-hairline)',
              backgroundColor: isEvening ? 'rgba(21, 20, 19, 0.65)' : 'rgba(250, 249, 246, 0.82)',
              color: fav && isEvening ? '#E8B968' : 'var(--text-primary)',
            }}
          >
            <Heart
              className="h-4 w-4 transition-transform duration-200"
              strokeWidth={1.6}
              fill={fav ? 'currentColor' : 'none'}
            />
          </button>

          {/* Bottom Hover Reveal — "+ Quick Add" */}
          <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 z-10 flex justify-center">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="press-scale pointer-events-none group-hover:pointer-events-auto focus:pointer-events-auto cursor-pointer flex w-full translate-y-2 items-center justify-center gap-1.5 rounded-sm border py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase opacity-0 backdrop-blur-md transition-all duration-250 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100"
              style={{
                transitionTimingFunction: 'var(--ease-out)',
                borderColor: isEvening ? 'rgba(232, 185, 104, 0.35)' : 'var(--border-hairline)',
                backgroundColor: justAdded
                  ? 'var(--btn-primary-bg)'
                  : isEvening
                  ? 'rgba(21, 20, 19, 0.88)'
                  : 'rgba(250, 249, 246, 0.94)',
                color: justAdded ? 'var(--btn-primary-text)' : 'var(--text-primary)',
              }}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{t.catalog.added}</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>{t.catalog.quickAdd.replace('+ ', '')}</span>
                </>
              )}
            </button>
          </div>
        </Link>

        {/* Product Meta below Card */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p
              className="text-[11px] font-normal tracking-[0.06em] uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              {MATERIAL_LABELS[primaryMaterial][lang]}
            </p>
            <Link
              to={`/product/${product.slug}`}
              className="font-editorial mt-0.5 block truncate text-[22px] leading-snug font-normal transition-opacity hover:opacity-75"
              style={{ color: 'var(--text-primary)' }}
            >
              {product.name[lang]}
            </Link>
          </div>

          <div className="shrink-0 text-right">
            <span
              className="tabular text-[14px] font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              {formatEur(product.priceEur, lang)}
            </span>
            {/* Minimal finish dots */}
            <div className="mt-1.5 flex items-center justify-end gap-1">
              {product.finishes.map((f) => (
                <span
                  key={f.id}
                  title={f.name[lang]}
                  className="h-2.5 w-2.5 rounded-full border"
                  style={{
                    backgroundColor: f.swatchHex,
                    borderColor: 'var(--border-strong)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function CatalogSection({
  category,
  material,
  sort,
  onCategoryChange,
  onMaterialChange,
  onSortChange,
  onResetFilters,
}: CatalogSectionProps) {
  const { lang, t, theme } = useStore();
  const isEvening = theme === 'evening';

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (category) {
      list = list.filter((p) => p.category === category);
    }
    if (material) {
      list = list.filter((p) => p.materials.includes(material));
    }
    if (sort === 'price-asc') {
      list.sort((a, b) => a.priceEur - b.priceEur);
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.priceEur - a.priceEur);
    } else {
      list.sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return list;
  }, [category, material, sort]);

  const hasActiveFilter = Boolean(category || material || sort !== 'featured');

  return (
    <section id="catalog" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p
                className="text-[11px] font-medium tracking-[0.18em] uppercase"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.catalog.eyebrow}
              </p>
              <h2
                className="font-editorial mt-2 text-[36px] leading-[1.08] font-normal sm:text-[46px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.catalog.heading}
              </h2>
            </div>

            <p className="tabular text-[12px] tracking-[0.06em] uppercase" style={{ color: 'var(--text-secondary)' }}>
              {t.catalog.showing}{' '}
              <span style={{ color: 'var(--text-primary)' }}>{filteredProducts.length}</span>{' '}
              {t.catalog.of} {PRODUCTS.length} {t.catalog.objects}
            </p>
          </div>
        </Reveal>

        {/* Top Filter & Sort Bar */}
        <div
          className="mb-10 flex flex-col gap-4 border-y py-5"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {/* Row 1: Category Tabs + Sort Select */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <button
                type="button"
                onClick={() => onCategoryChange(null)}
                className="press-scale cursor-pointer shrink-0 rounded-sm border px-3.5 py-1.5 text-[12px] font-medium tracking-[0.04em] transition-colors"
                style={{
                  borderColor: !category ? 'var(--text-primary)' : 'var(--border-hairline)',
                  backgroundColor: !category ? 'var(--btn-primary-bg)' : 'transparent',
                  color: !category ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                }}
              >
                {t.catalog.allCategories}
              </button>

              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onCategoryChange(active ? null : cat)}
                    className="press-scale cursor-pointer shrink-0 rounded-sm border px-3.5 py-1.5 text-[12px] font-medium tracking-[0.04em] transition-colors"
                    style={{
                      borderColor: active ? 'var(--text-primary)' : 'var(--border-hairline)',
                      backgroundColor: active ? 'var(--btn-primary-bg)' : 'transparent',
                      color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                    }}
                  >
                    {CATEGORY_LABELS[cat][lang]}
                  </button>
                );
              })}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3 self-start lg:self-auto">
              <label
                htmlFor="catalog-sort"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.1em] uppercase"
                style={{ color: 'var(--text-secondary)' }}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{t.catalog.sortLabel}</span>
              </label>

              <select
                id="catalog-sort"
                value={sort}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="cursor-pointer rounded-sm border px-3 py-1.5 text-[12px] font-medium focus:outline-none"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-page)',
                  color: 'var(--text-primary)',
                }}
              >
                <option value="featured">{t.catalog.sortFeatured}</option>
                <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                <option value="price-desc">{t.catalog.sortPriceDesc}</option>
              </select>
            </div>
          </div>

          {/* Row 2: Material Filters + Reset */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="mr-1 text-[11px] font-medium tracking-[0.12em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                {t.catalog.materialLabel}:
              </span>

              <button
                type="button"
                onClick={() => onMaterialChange(null)}
                className="press-scale cursor-pointer rounded-sm px-2.5 py-1 text-[12px] transition-colors"
                style={{
                  backgroundColor: !material ? 'var(--bg-subtle)' : 'transparent',
                  color: !material ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                {t.catalog.allMaterials}
              </button>

              {MATERIALS.map((mat) => {
                const active = material === mat;
                return (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => onMaterialChange(active ? null : mat)}
                    className="press-scale cursor-pointer rounded-sm border px-3 py-1 text-[12px] transition-colors"
                    style={{
                      borderColor: active
                        ? isEvening
                          ? 'rgba(232, 185, 104, 0.6)'
                          : 'var(--text-primary)'
                        : 'var(--border-hairline)',
                      backgroundColor: active
                        ? isEvening
                          ? 'rgba(232, 185, 104, 0.14)'
                          : 'var(--bg-card)'
                        : 'transparent',
                      color: active
                        ? isEvening
                          ? '#E8B968'
                          : 'var(--text-primary)'
                        : 'var(--text-secondary)',
                    }}
                  >
                    {MATERIAL_LABELS[mat][lang]}
                  </button>
                );
              })}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="press-scale cursor-pointer inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-opacity hover:opacity-70"
                style={{ color: 'var(--text-secondary)' }}
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.6} />
                <span>{t.catalog.clearFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid: 3 columns desktop, 1–2 mobile */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center border px-6 py-20 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <h3
              className="font-editorial text-[28px] font-normal"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.catalog.emptyTitle}
            </h3>
            <p className="mt-2 max-w-md text-[14px]" style={{ color: 'var(--text-secondary)' }}>
              {t.catalog.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="press-scale cursor-pointer mt-6 rounded-sm px-6 py-2.5 text-[12px] font-medium tracking-[0.08em] uppercase"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-text)',
              }}
            >
              {t.catalog.clearFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
