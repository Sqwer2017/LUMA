import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Check } from 'lucide-react';
import { CATEGORY_LABELS } from '../i18n/translations';
import { useStore } from '../context/StoreContext';
import type { CategorySlug } from '../types';

const FOOTER_CATEGORIES: CategorySlug[] = [
  'table-lamps',
  'floor-lamps',
  'pendant-lights',
  'wall-sconces',
];

export function Footer() {
  const { lang, t, theme } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();
  const isEvening = theme === 'evening';

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      className="border-t"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-card)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="font-editorial text-[28px] font-medium tracking-[0.22em]"
              style={{ color: 'var(--text-primary)' }}
            >
              LUMA
            </Link>
            <p
              className="mt-4 max-w-[300px] text-[14px] leading-[1.7] font-light"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.footer.tagline}
            </p>
            <p
              className="mt-6 text-[11px] tracking-[0.12em] uppercase tabular"
              style={{ color: 'var(--text-muted)' }}
            >
              Bredgade 45 · 1260 København K
            </p>
          </div>

          {/* Catalog Column */}
          <div className="lg:col-span-2">
            <h3
              className="text-[11px] font-medium tracking-[0.16em] uppercase"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.footer.colCatalog}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      navigate(`/?category=${cat}#catalog`);
                      setTimeout(() => {
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                      }, 80);
                    }}
                    className="editorial-link cursor-pointer text-[13px] font-light transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {CATEGORY_LABELS[cat][lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Column */}
          <div className="lg:col-span-2">
            <h3
              className="text-[11px] font-medium tracking-[0.16em] uppercase"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.footer.colService}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] font-light" style={{ color: 'var(--text-secondary)' }}>
              <li>{t.footer.shippingReturns}</li>
              <li>{t.footer.tradeProgram}</li>
              <li>{t.footer.careGuide}</li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4">
            <h3
              className="text-[11px] font-medium tracking-[0.16em] uppercase"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.footer.newsletterTitle}
            </h3>
            <p
              className="mt-3 text-[13px] leading-[1.65] font-light"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.footer.newsletterDesc}
            </p>

            {subscribed ? (
              <div
                className="mt-5 inline-flex items-center gap-2 border px-4 py-2.5 text-[12px]"
                style={{
                  borderColor: isEvening ? 'rgba(232, 185, 104, 0.4)' : 'var(--border-strong)',
                  color: isEvening ? '#E8B968' : 'var(--text-primary)',
                }}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{t.footer.newsletterDone}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.newsletterPlaceholder}
                  className="w-full rounded-none border border-r-0 px-3.5 py-2.5 text-[13px] focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
                <button
                  type="submit"
                  className="press-scale cursor-pointer shrink-0 rounded-none border px-5 py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase"
                  style={{
                    backgroundColor: 'var(--btn-primary-bg)',
                    borderColor: 'var(--btn-primary-bg)',
                    color: 'var(--btn-primary-text)',
                  }}
                >
                  {t.footer.newsletterBtn}
                </button>
              </form>
            )}
          </div>
        </div>

        <div
          className="mt-14 flex flex-col items-start justify-between gap-3 border-t pt-6 text-[11px] sm:flex-row sm:items-center"
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-muted)',
          }}
        >
          <span>{t.footer.rights}</span>
          <span className="tabular tracking-[0.08em] uppercase">
            COPENHAGEN · 2700K / 3000K / 4000K
          </span>
        </div>
      </div>
    </footer>
  );
}
