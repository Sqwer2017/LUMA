import { ArrowRight, Moon, Sparkles, Sun } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { KelvinTemp } from '../types';
import { assetUrl } from '../utils/assetUrl';

const KELVIN_STYLES: Record<
  KelvinTemp,
  { core: string; mid: string; halo: string; label: string }
> = {
  2700: {
    core: 'rgba(232, 185, 104, 0.52)',
    mid: 'rgba(232, 175, 88, 0.24)',
    halo: 'rgba(214, 148, 62, 0.08)',
    label: '2700K',
  },
  3000: {
    core: 'rgba(246, 214, 152, 0.46)',
    mid: 'rgba(240, 206, 145, 0.20)',
    halo: 'rgba(225, 192, 130, 0.07)',
    label: '3000K',
  },
  4000: {
    core: 'rgba(245, 243, 238, 0.44)',
    mid: 'rgba(228, 232, 236, 0.18)',
    halo: 'rgba(205, 214, 224, 0.06)',
    label: '4000K',
  },
};

export function HeroSection() {
  const { t, theme, setTheme, toggleTheme, ambientKelvin, setAmbientKelvin } = useStore();
  const isEvening = theme === 'evening';
  const kelvinVisual = KELVIN_STYLES[ambientKelvin];

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative w-full border-b"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        {/* Left 50% — Architectural Editorial Copy */}
        <div
          className="flex flex-col justify-between px-6 py-14 sm:px-10 lg:px-14 lg:py-20 xl:px-16"
          style={{
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="my-auto max-w-[540px]">
            <p
              className="mb-6 text-[11px] font-medium tracking-[0.18em] uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.hero.eyebrow}
            </p>

            <h1
              className="font-editorial text-[46px] leading-[1.03] font-normal tracking-[-0.015em] sm:text-[60px] xl:text-[72px]"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.hero.headline}
            </h1>

            <p
              className="mt-7 max-w-[460px] text-[15px] leading-[1.7] font-light sm:text-[16px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.hero.subheadline}
            </p>

            {/* Primary CTA + Ambient Mode Link */}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="press-scale group cursor-pointer inline-flex items-center gap-3 rounded-sm px-7 py-3.5 text-[13px] font-medium tracking-[0.08em] uppercase"
                style={{
                  backgroundColor: 'var(--btn-primary-bg)',
                  color: 'var(--btn-primary-text)',
                }}
              >
                <span>{t.hero.cta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="editorial-link cursor-pointer inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] uppercase transition-colors"
                style={{
                  color: isEvening ? '#E8B968' : 'var(--text-secondary)',
                }}
              >
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{isEvening ? t.nav.toggleDay : t.hero.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Quiet Architectural Footer Strip inside Hero */}
          <div
            className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-[11px] tracking-[0.08em] uppercase"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <div className="flex items-center gap-3">
              <span
                className={`h-2 w-2 rounded-full transition-all duration-500 ${
                  isEvening ? 'evening-glow-dot' : ''
                }`}
                style={{
                  backgroundColor: isEvening ? '#E8B968' : 'var(--border-strong)',
                }}
              />
              <span>{isEvening ? t.hero.sceneCaptionEvening : t.hero.sceneCaptionDay}</span>
            </div>
            <span className="tabular">55.6761° N · 12.5683° E</span>
          </div>
        </div>

        {/* Right 50% — Interactive Day / Evening Room Mini-Scene */}
        <div
          className="relative min-h-[500px] overflow-hidden border-t lg:min-h-[680px] lg:border-t-0 lg:border-l"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: isEvening ? '#151413' : '#EAE6DE',
          }}
        >
          {/* Base Daylight Room Render */}
          <img
            src={assetUrl('images/hero-day.jpg')}
            alt="LUMA architectural living room in natural Nordic morning light"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000"
            style={{
              transform: isEvening ? 'scale(1.015)' : 'scale(1)',
              transitionTimingFunction: 'var(--ease-light)',
            }}
          />

          {/* Pixel-Aligned Evening Room Render (crossfades smoothly when Evening Light is ON) */}
          <img
            src={assetUrl('images/hero-evening.jpg')}
            alt="LUMA architectural living room in evening twilight with glowing floor lamp"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center transition-all duration-900"
            style={{
              opacity: isEvening ? 1 : 0,
              transform: isEvening ? 'scale(1.015)' : 'scale(1)',
              transitionTimingFunction: 'var(--ease-light)',
            }}
          />

          {/* Seamless Full-Bleed Volumetric Lamp Glow (no rectangular box edges) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-900"
            style={{
              opacity: isEvening ? 1 : 0,
              transitionTimingFunction: 'var(--ease-light)',
              background: `radial-gradient(ellipse 46% 52% at 81% 50%, ${kelvinVisual.core} 0%, ${kelvinVisual.mid} 34%, ${kelvinVisual.halo} 60%, transparent 82%), radial-gradient(ellipse 58% 30% at 75% 86%, ${kelvinVisual.mid} 0%, transparent 72%)`,
              mixBlendMode: 'screen',
            }}
          />

          {/* Clickable Interactive Floor Lamp Hotspot — subtle architectural switch */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.hero.sceneHint}
            className="group cursor-pointer absolute z-20 flex flex-col items-center focus:outline-none"
            style={{ left: '81%', top: '49%', transform: 'translate(-50%, -50%)' }}
          >
            <span
              className="relative flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-300 group-hover:scale-115"
              style={{
                borderColor: isEvening ? 'rgba(232, 185, 104, 0.72)' : 'rgba(250, 249, 246, 0.65)',
                backgroundColor: isEvening ? 'rgba(21, 20, 19, 0.48)' : 'rgba(28, 27, 26, 0.32)',
              }}
            >
              <span
                className={`h-2 w-2 rounded-full transition-all duration-500 ${
                  isEvening ? 'evening-glow-dot' : ''
                }`}
                style={{ backgroundColor: isEvening ? '#E8B968' : '#FAF9F6' }}
              />
            </span>
            <span
              className="mt-2 whitespace-nowrap rounded-sm border px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] uppercase opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100"
              style={{
                borderColor: isEvening ? 'rgba(232, 185, 104, 0.35)' : 'rgba(28, 27, 26, 0.14)',
                backgroundColor: isEvening ? 'rgba(21, 20, 19, 0.82)' : 'rgba(250, 249, 246, 0.88)',
                color: isEvening ? '#F4F1EA' : '#1C1B1A',
              }}
            >
              {t.hero.sceneHint}
            </span>
          </button>

          {/* Bottom Floating Architectural Light Control Bar */}
          <div className="absolute right-5 bottom-5 left-5 z-20 flex flex-wrap items-center justify-between gap-3">
            {/* Day / Evening Toggle Pill */}
            <div
              className="inline-flex items-center rounded-sm border p-0.5 backdrop-blur-md"
              style={{
                borderColor: isEvening ? 'rgba(244, 241, 234, 0.18)' : 'rgba(28, 27, 26, 0.14)',
                backgroundColor: isEvening ? 'rgba(21, 20, 19, 0.76)' : 'rgba(250, 249, 246, 0.84)',
              }}
            >
              <button
                type="button"
                onClick={() => setTheme('day')}
                className="press-scale cursor-pointer inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] uppercase transition-colors"
                style={{
                  backgroundColor: !isEvening ? '#1C1B1A' : 'transparent',
                  color: !isEvening ? '#FAF9F6' : '#A6A097',
                }}
              >
                <Sun className="h-3.5 w-3.5" strokeWidth={1.6} />
                {t.hero.sceneDayBtn}
              </button>
              <button
                type="button"
                onClick={() => setTheme('evening')}
                className="press-scale cursor-pointer inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] uppercase transition-colors"
                style={{
                  backgroundColor: isEvening ? '#E8B968' : 'transparent',
                  color: isEvening ? '#151413' : '#736F6A',
                }}
              >
                <Moon className="h-3.5 w-3.5" strokeWidth={1.6} />
                {t.hero.sceneEveningBtn}
              </button>
            </div>

            {/* Live Kelvin Selector (fades in gracefully in Evening mode) */}
            <div
              className="inline-flex items-center gap-1 rounded-sm border p-0.5 backdrop-blur-md transition-all duration-400"
              style={{
                opacity: isEvening ? 1 : 0,
                pointerEvents: isEvening ? 'auto' : 'none',
                transform: isEvening ? 'translateY(0)' : 'translateY(6px)',
                borderColor: 'rgba(232, 185, 104, 0.30)',
                backgroundColor: 'rgba(21, 20, 19, 0.78)',
              }}
            >
              {([2700, 3000, 4000] as KelvinTemp[]).map((k) => {
                const active = ambientKelvin === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setAmbientKelvin(k)}
                    className="press-scale cursor-pointer rounded-sm px-2.5 py-1 text-[11px] font-medium tabular transition-colors"
                    style={{
                      backgroundColor: active ? 'rgba(232, 185, 104, 0.22)' : 'transparent',
                      color: active ? '#E8B968' : '#A6A097',
                    }}
                  >
                    {k}K
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
