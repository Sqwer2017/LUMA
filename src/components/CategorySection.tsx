import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_CARDS, PRODUCTS } from '../data/products';
import { CATEGORY_LABELS } from '../i18n/translations';
import { useStore } from '../context/StoreContext';
import type { CategorySlug } from '../types';
import { Reveal } from './Motion';

interface CategorySectionProps {
  activeCategory: CategorySlug | null;
  onSelectCategory: (slug: CategorySlug) => void;
}

export function CategorySection({ activeCategory, onSelectCategory }: CategorySectionProps) {
  const { lang, t } = useStore();

  return (
    <section
      id="collections"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-end">
            <div>
              <p
                className="text-[11px] font-medium tracking-[0.18em] uppercase"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.categories.eyebrow}
              </p>
              <h2
                className="font-editorial mt-2 text-[36px] leading-[1.08] font-normal sm:text-[46px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.categories.heading}
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_CARDS.map((card, index) => {
            const count = PRODUCTS.filter((p) => p.category === card.slug).length;
            const meta = CATEGORY_LABELS[card.slug];
            const isSelected = activeCategory === card.slug;

            return (
              <Reveal key={card.slug} delayMs={index * 70}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(card.slug)}
                  className="group cursor-pointer block w-full text-left focus:outline-none"
                >
                  <div
                    className="relative aspect-[4/5] w-full overflow-hidden border transition-colors duration-300"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <img
                      src={card.image}
                      alt={meta[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      style={{ transitionTimingFunction: 'var(--ease-out)' }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(21,20,19,0.18) 0%, transparent 36%)',
                      }}
                    />

                    {/* Subtle top-right index counter */}
                    <span
                      className="tabular absolute top-3.5 right-3.5 rounded-sm border px-2 py-0.5 text-[10px] font-medium tracking-[0.1em] uppercase backdrop-blur-sm"
                      style={{
                        borderColor: 'rgba(250, 249, 246, 0.3)',
                        backgroundColor: 'rgba(21, 20, 19, 0.45)',
                        color: '#FAF9F6',
                      }}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div>
                      <h3
                        className="font-editorial inline-flex items-center gap-2 text-[24px] leading-tight font-normal"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <span>{meta[lang]}</span>
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: 'var(--text-primary)' }}
                          />
                        )}
                      </h3>
                      <p
                        className="mt-1 text-[12px] font-light"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {meta.subtitle[lang]}
                      </p>
                    </div>
                    <div className="flex flex-col items-end">
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: 'var(--text-primary)' }}
                        strokeWidth={1.5}
                      />
                      <span
                        className="tabular mt-1.5 text-[11px]"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {count} {count === 1 ? t.categories.piece : t.categories.pieces}
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
