import { Moon, Sun } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { KelvinTemp } from '../types';
import { assetUrl } from '../utils/assetUrl';
import { Reveal } from './Motion';

const EDITORIAL_KELVIN: Record<
  KelvinTemp,
  {
    bulbCore: string;
    bulbEdge: string;
    haloInner: string;
    haloOuter: string;
    tablePool: string;
  }
> = {
  2700: {
    bulbCore: 'rgba(255, 244, 214, 0.94)',
    bulbEdge: 'rgba(232, 185, 104, 0.72)',
    haloInner: 'rgba(232, 185, 104, 0.46)',
    haloOuter: 'rgba(214, 152, 62, 0.14)',
    tablePool: 'rgba(232, 185, 104, 0.28)',
  },
  3000: {
    bulbCore: 'rgba(255, 248, 228, 0.92)',
    bulbEdge: 'rgba(244, 212, 150, 0.66)',
    haloInner: 'rgba(242, 208, 146, 0.40)',
    haloOuter: 'rgba(224, 190, 128, 0.12)',
    tablePool: 'rgba(242, 208, 146, 0.24)',
  },
  4000: {
    bulbCore: 'rgba(252, 253, 255, 0.90)',
    bulbEdge: 'rgba(232, 238, 244, 0.62)',
    haloInner: 'rgba(226, 234, 242, 0.36)',
    haloOuter: 'rgba(202, 214, 226, 0.10)',
    tablePool: 'rgba(226, 234, 242, 0.20)',
  },
};

export function EditorialSection() {
  const { t, theme, toggleTheme, ambientKelvin } = useStore();
  const isEvening = theme === 'evening';
  const glow = EDITORIAL_KELVIN[ambientKelvin];

  return (
    <section
      id="about"
      className="border-t"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      {/* Full-Width Calm Editorial Pause */}
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Reveal>
          <div
            className="relative overflow-hidden border"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: '#151413',
            }}
          >
            <div className="relative aspect-[16/9] w-full">
              <img
                src={assetUrl('images/editorial-interior.jpg')}
                alt="Calm Scandinavian dining space with travertine table and opal glass pendant"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-all duration-1000"
                style={{
                  transitionTimingFunction: 'var(--ease-light)',
                  filter: isEvening
                    ? 'brightness(0.44) contrast(1.09) saturate(0.84)'
                    : 'brightness(1) contrast(1) saturate(1)',
                }}
              />

              {/* Subtle dusk atmospheric vignette around outer edges in Evening mode */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-900"
                style={{
                  opacity: isEvening ? 1 : 0,
                  transitionTimingFunction: 'var(--ease-light)',
                  background:
                    'radial-gradient(ellipse 68% 72% at 50% 42%, transparent 25%, rgba(14, 15, 19, 0.56) 100%)',
                }}
              />

              {/* Multi-Layer Pendant Volumetric CSS Glow (exact center of central opal globe: 50% 33.5%) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-900"
                style={{
                  opacity: isEvening ? 1 : 0,
                  transitionTimingFunction: 'var(--ease-light)',
                  background: `
                    radial-gradient(ellipse 5.5% 10.5% at 50% 33.2%, ${glow.bulbCore} 0%, ${glow.bulbEdge} 58%, transparent 100%),
                    radial-gradient(ellipse 30% 48% at 50% 35%, ${glow.haloInner} 0%, ${glow.haloOuter} 45%, transparent 78%),
                    radial-gradient(ellipse 40% 24% at 50% 66%, ${glow.tablePool} 0%, transparent 74%)
                  `,
                  mixBlendMode: 'screen',
                  transition: 'opacity 900ms var(--ease-light), background 450ms ease',
                }}
              />
            </div>
          </div>
        </Reveal>

        {/* Quiet Editorial Text Columns */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p
              className="text-[11px] font-medium tracking-[0.18em] uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.editorial.eyebrow}
            </p>
            <h2
              className="font-editorial mt-3 text-[36px] leading-[1.08] font-normal sm:text-[46px]"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.editorial.heading}
            </h2>

            <button
              type="button"
              onClick={toggleTheme}
              className="press-scale cursor-pointer mt-8 inline-flex items-center gap-2.5 rounded-sm border px-5 py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors"
              style={{
                borderColor: isEvening ? 'rgba(232, 185, 104, 0.5)' : 'var(--border-strong)',
                color: isEvening ? '#E8B968' : 'var(--text-primary)',
                backgroundColor: isEvening ? 'rgba(232, 185, 104, 0.08)' : 'transparent',
              }}
            >
              {isEvening ? (
                <Sun className="h-3.5 w-3.5" strokeWidth={1.6} />
              ) : (
                <Moon className="h-3.5 w-3.5" strokeWidth={1.6} />
              )}
              <span>{isEvening ? t.nav.toggleDay : t.editorial.cta}</span>
            </button>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <p
                className="text-[15px] leading-[1.78] font-light"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.editorial.body1}
              </p>
              <p
                className="text-[15px] leading-[1.78] font-light"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.editorial.body2}
              </p>
            </div>

            {/* Quiet Craft Metrics */}
            <div
              className="mt-10 grid grid-cols-3 gap-6 border-t pt-8"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div>
                <p
                  className="font-editorial tabular text-[32px] leading-none font-normal sm:text-[40px]"
                  style={{ color: isEvening ? '#E8B968' : 'var(--text-primary)' }}
                >
                  {t.editorial.stat1Value}
                </p>
                <p className="mt-2 text-[12px] font-light" style={{ color: 'var(--text-secondary)' }}>
                  {t.editorial.stat1Label}
                </p>
              </div>
              <div>
                <p
                  className="font-editorial tabular text-[32px] leading-none font-normal sm:text-[40px]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t.editorial.stat2Value}
                </p>
                <p className="mt-2 text-[12px] font-light" style={{ color: 'var(--text-secondary)' }}>
                  {t.editorial.stat2Label}
                </p>
              </div>
              <div>
                <p
                  className="font-editorial tabular text-[32px] leading-none font-normal sm:text-[40px]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t.editorial.stat3Value}
                </p>
                <p className="mt-2 text-[12px] font-light" style={{ color: 'var(--text-secondary)' }}>
                  {t.editorial.stat3Label}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Material Honesty 3-Column Strip */}
        <div
          className="mt-20 border-t pt-14"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p
                  className="text-[11px] font-medium tracking-[0.18em] uppercase"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t.about.eyebrow}
                </p>
                <h3
                  className="font-editorial mt-2 text-[30px] leading-tight font-normal sm:text-[38px]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t.about.heading}
                </h3>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { num: '01', title: t.about.pillar1Title, desc: t.about.pillar1Desc },
              { num: '02', title: t.about.pillar2Title, desc: t.about.pillar2Desc },
              { num: '03', title: t.about.pillar3Title, desc: t.about.pillar3Desc },
            ].map((pillar, i) => (
              <Reveal key={pillar.num} delayMs={i * 75}>
                <div
                  className="h-full border p-7"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <span
                    className="tabular text-[11px] font-medium tracking-[0.14em]"
                    style={{ color: isEvening ? '#E8B968' : 'var(--text-muted)' }}
                  >
                    {pillar.num}
                  </span>
                  <h4
                    className="font-editorial mt-4 text-[24px] leading-snug font-normal"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {pillar.title}
                  </h4>
                  <p
                    className="mt-2.5 text-[14px] leading-[1.7] font-light"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {pillar.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
