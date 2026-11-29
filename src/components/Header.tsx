import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Header() {
  const {
    lang,
    toggleLang,
    t,
    theme,
    toggleTheme,
    cartCount,
    favoritesCount,
    openCart,
    openFavorites,
    openSearch,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isEvening = theme === 'evening';

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="sticky top-0 z-40 w-full border-b transition-colors duration-500 backdrop-blur-md"
      style={{
        backgroundColor: isEvening ? 'rgba(21, 20, 19, 0.88)' : 'rgba(250, 249, 246, 0.90)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left — Brand Wordmark */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center md:hidden press-scale"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span
              className="font-editorial text-[26px] font-medium tracking-[0.22em] leading-none"
              style={{ color: 'var(--text-primary)' }}
            >
              LUMA
            </span>
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                isEvening ? 'evening-glow-dot opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
              style={{ backgroundColor: '#E8B968' }}
            />
          </Link>
        </div>

        {/* Center — Exactly 3 Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-10">
          <button
            type="button"
            onClick={() => scrollToSection('catalog')}
            className="editorial-link cursor-pointer text-[13px] font-normal tracking-[0.06em] uppercase transition-colors"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.nav.shop}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('collections')}
            className="editorial-link cursor-pointer text-[13px] font-normal tracking-[0.06em] uppercase transition-colors"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.nav.collections}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="editorial-link cursor-pointer text-[13px] font-normal tracking-[0.06em] uppercase transition-colors"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.nav.about}
          </button>
        </nav>

        {/* Right — Ambient Toggle, Language Switcher + 3 Core Icons */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Evening Light Theme Switch */}
          <button
            type="button"
            onClick={toggleTheme}
            title={isEvening ? t.nav.toggleDay : t.nav.toggleEvening}
            aria-label={isEvening ? t.nav.toggleDay : t.nav.toggleEvening}
            className="press-scale cursor-pointer mr-1 inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-[11px] font-medium tracking-[0.06em] uppercase transition-all"
            style={{
              borderColor: isEvening ? 'rgba(232, 185, 104, 0.42)' : 'var(--border-hairline)',
              backgroundColor: isEvening ? 'rgba(232, 185, 104, 0.08)' : 'transparent',
              color: isEvening ? '#E8B968' : 'var(--text-secondary)',
            }}
          >
            {isEvening ? (
              <Moon className="h-3.5 w-3.5" strokeWidth={1.6} />
            ) : (
              <Sun className="h-3.5 w-3.5" strokeWidth={1.6} />
            )}
            <span className="hidden lg:inline">
              {isEvening ? t.nav.eveningMode : t.nav.dayMode}
            </span>
          </button>

          {/* EN / RU Language Toggle */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            className="press-scale cursor-pointer mr-1 inline-flex h-8 items-center rounded-sm border px-2 text-[11px] font-medium tracking-[0.08em] uppercase tabular"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <span style={{ color: lang === 'en' ? 'var(--text-primary)' : 'var(--text-muted)' }}>
              EN
            </span>
            <span className="mx-1 opacity-40">/</span>
            <span style={{ color: lang === 'ru' ? 'var(--text-primary)' : 'var(--text-muted)' }}>
              RU
            </span>
          </button>

          {/* 1. Quick Search */}
          <button
            type="button"
            onClick={openSearch}
            aria-label={t.nav.search}
            title={`${t.nav.search} (⌘K)`}
            className="press-scale cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-sm transition-colors hover:bg-[var(--bg-card)]"
            style={{ color: 'var(--text-primary)' }}
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>

          {/* 2. Favorites with tabular-nums counter */}
          <button
            type="button"
            onClick={openFavorites}
            aria-label={t.nav.favorites}
            className="press-scale cursor-pointer relative inline-flex h-9 items-center gap-1 rounded-sm px-2 transition-colors hover:bg-[var(--bg-card)]"
            style={{ color: 'var(--text-primary)' }}
          >
            <Heart
              className="h-[18px] w-[18px]"
              strokeWidth={1.5}
              fill={favoritesCount > 0 ? 'currentColor' : 'none'}
            />
            <span
              className="tabular text-[11px] font-medium min-w-[14px] text-center"
              style={{ color: favoritesCount > 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}
            >
              {favoritesCount}
            </span>
          </button>

          {/* 3. Cart with tabular-nums counter */}
          <button
            type="button"
            onClick={openCart}
            aria-label={t.nav.cart}
            className="press-scale cursor-pointer relative inline-flex h-9 items-center gap-1.5 rounded-sm px-2.5 transition-colors hover:bg-[var(--bg-card)]"
            style={{ color: 'var(--text-primary)' }}
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
            <span
              className="tabular inline-flex min-w-[18px] items-center justify-center text-[11px] font-medium"
              style={{
                color:
                  cartCount > 0 && isEvening
                    ? '#E8B968'
                    : cartCount > 0
                    ? 'var(--text-primary)'
                    : 'var(--text-secondary)',
              }}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div
        className="accordion-panel md:hidden"
        data-open={mobileMenuOpen}
        style={{ backgroundColor: 'var(--bg-page)' }}
      >
        <div className="accordion-inner">
          <div
            className="flex flex-col gap-1 border-t px-6 py-4"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <button
              type="button"
              onClick={() => scrollToSection('catalog')}
              className="py-2.5 text-left text-sm tracking-[0.06em] uppercase"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.nav.shop}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('collections')}
              className="py-2.5 text-left text-sm tracking-[0.06em] uppercase"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.nav.collections}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="py-2.5 text-left text-sm tracking-[0.06em] uppercase"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.nav.about}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
