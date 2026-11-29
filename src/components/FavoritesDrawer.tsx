import { Link } from 'react-router';
import { Heart, Plus, X } from 'lucide-react';
import { getProductById } from '../data/products';
import { formatEur } from '../i18n/translations';
import { useStore } from '../context/StoreContext';

export function FavoritesDrawer() {
  const {
    lang,
    t,
    favorites,
    favoritesCount,
    toggleFavorite,
    addToCart,
    isFavoritesOpen,
    closeFavorites,
  } = useStore();

  return (
    <div
      aria-hidden={!isFavoritesOpen}
      className={`fixed inset-0 z-50 ${
        isFavoritesOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div
        onClick={closeFavorites}
        className="drawer-backdrop fixed inset-0 bg-black/40 backdrop-blur-[2px]"
        style={{ opacity: isFavoritesOpen ? 1 : 0 }}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t.favorites.title}
        className="drawer-sheet fixed top-0 right-0 flex h-full w-full max-w-[420px] flex-col border-l"
        style={{
          backgroundColor: 'var(--bg-page)',
          borderColor: 'var(--border-hairline)',
          transform: isFavoritesOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        <div
          className="flex items-center justify-between border-b px-6 py-5"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-baseline gap-2.5">
            <h2
              className="font-editorial text-[28px] leading-none font-normal"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.favorites.title}
            </h2>
            <span className="tabular text-[12px]" style={{ color: 'var(--text-secondary)' }}>
              ({favoritesCount})
            </span>
          </div>

          <button
            type="button"
            onClick={closeFavorites}
            aria-label="Close Favorites"
            className="press-scale cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-sm hover:bg-[var(--bg-card)]"
            style={{ color: 'var(--text-primary)' }}
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {favorites.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <Heart
                className="mb-4 h-7 w-7 opacity-35"
                style={{ color: 'var(--text-secondary)' }}
                strokeWidth={1.2}
              />
              <h3
                className="font-editorial text-[26px] font-normal"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.favorites.emptyTitle}
              </h3>
              <p
                className="mt-2 max-w-[260px] text-[13px] leading-relaxed font-light"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.favorites.emptyDesc}
              </p>
            </div>
          ) : (
            <ul className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
              {favorites.map((id) => {
                const product = getProductById(id);
                if (!product) return null;

                return (
                  <li
                    key={product.id}
                    className="flex gap-4 py-5 first:pt-1"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={closeFavorites}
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
                            onClick={closeFavorites}
                            className="font-editorial text-[19px] leading-snug font-normal hover:opacity-75"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {product.name[lang]}
                          </Link>
                          <p
                            className="tabular mt-0.5 text-[13px]"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {formatEur(product.priceEur, lang)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleFavorite(product.id)}
                          aria-label="Remove from favorites"
                          className="cursor-pointer p-1 opacity-60 transition-opacity hover:opacity-100"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <X className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, product.finishes[0].id, true)}
                          className="press-scale cursor-pointer inline-flex items-center gap-1.5 rounded-sm px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase"
                          style={{
                            backgroundColor: 'var(--btn-primary-bg)',
                            color: 'var(--btn-primary-text)',
                          }}
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.8} />
                          <span>{t.favorites.addToCart}</span>
                        </button>

                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeFavorites}
                          className="rounded-sm border px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors hover:bg-[var(--bg-card)]"
                          style={{
                            borderColor: 'var(--border-hairline)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {t.favorites.viewPiece}
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
