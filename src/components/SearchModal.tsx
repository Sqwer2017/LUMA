import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORY_LABELS, MATERIAL_LABELS, formatEur } from '../i18n/translations';
import { useStore } from '../context/StoreContext';

const QUICK_TERMS = {
  en: ['Brass', 'Opal Glass', 'Oak', 'Ceramic', 'Floor', 'Pendant'],
  ru: ['Латунь', 'Опаловое стекло', 'Дуб', 'Керамика', 'Торшер', 'Подвес'],
};

export function SearchModal() {
  const { lang, t, isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      // Focus instantaneously (Emil Kowalski keyboard-action rule)
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);

    return PRODUCTS.filter((p) => {
      const haystack = [
        p.name.en,
        p.name.ru,
        p.subtitle.en,
        p.subtitle.ru,
        CATEGORY_LABELS[p.category].en,
        CATEGORY_LABELS[p.category].ru,
        ...p.materials.map((m) => MATERIAL_LABELS[m].en),
        ...p.materials.map((m) => MATERIAL_LABELS[m].ru),
        ...p.finishes.map((f) => f.name.en),
        ...p.finishes.map((f) => f.name.ru),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.search}
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
    >
      <div
        onClick={closeSearch}
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
      />

      <div
        className="relative z-10 w-full max-w-[680px] border"
        style={{
          backgroundColor: 'var(--bg-page)',
          borderColor: 'var(--border-strong)',
        }}
      >
        {/* Search Input Row */}
        <div
          className="flex items-center gap-3 border-b px-5 py-4"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-secondary)' }} strokeWidth={1.6} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full bg-transparent text-[15px] font-light focus:outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close Search"
            className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-sm hover:bg-[var(--bg-card)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Quick Filter Chips */}
        <div
          className="flex flex-wrap items-center gap-2 border-b px-5 py-3"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-card)',
          }}
        >
          <span
            className="mr-1 text-[10px] font-medium tracking-[0.14em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            {t.search.quickLinks}:
          </span>
          {QUICK_TERMS[lang].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="press-scale cursor-pointer rounded-sm border px-2.5 py-0.5 text-[11px] transition-colors hover:border-[var(--text-primary)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-page)',
                color: 'var(--text-secondary)',
              }}
            >
              {term}
            </button>
          ))}
        </div>

        {/* Live Results */}
        <div className="max-h-[420px] overflow-y-auto p-3">
          {results.length === 0 ? (
            <p
              className="py-10 text-center text-[13px] font-light"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.search.noResults}
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="group flex items-center gap-4 rounded-sm p-2.5 transition-colors hover:bg-[var(--bg-card)]"
                  >
                    <div
                      className="h-14 w-12 shrink-0 overflow-hidden border"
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
                            ? 'object-contain p-1'
                            : 'object-cover'
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className="font-editorial truncate text-[20px] leading-tight"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {product.name[lang]}
                      </p>
                      <p
                        className="truncate text-[12px] font-light"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {CATEGORY_LABELS[product.category][lang]} ·{' '}
                        {product.materials.map((m) => MATERIAL_LABELS[m][lang]).join(', ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className="tabular text-[13px] font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {formatEur(product.priceEur, lang)}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 opacity-40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        style={{ color: 'var(--text-primary)' }}
                        strokeWidth={1.5}
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer hint */}
        <div
          className="flex items-center justify-between border-t px-5 py-2.5 text-[10px] tracking-[0.12em] uppercase"
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-muted)',
          }}
        >
          <span className="tabular">
            {t.search.results}: {results.length}
          </span>
          <span>{t.search.hint}</span>
        </div>
      </div>
    </div>
  );
}
