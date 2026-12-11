import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Check, FileText, Info, ShieldCheck, Zap } from 'lucide-react';
import {
  COMMERCIAL_CONFIG,
  HERO_METRICS,
  OFFICIAL_COLORS,
  OfficialColorOption,
} from '../config/ev2Specs';
import { OrbitalHeroCanvas } from './OrbitalHeroCanvas';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  selectedColor: OfficialColorOption;
  onSelectColor: (color: OfficialColorOption) => void;
  onNavigate: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  selectedColor,
  onSelectColor,
  onNavigate,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        opacity: 0,
        y: 12,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden pt-20 pb-8 sm:pb-10"
    >
      <OrbitalHeroCanvas theme={theme} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            theme === 'light'
              ? 'radial-gradient(ellipse 76% 66% at 50% 45%, rgba(246,245,242,0.94) 36%, rgba(246,245,242,0.45) 82%, rgba(246,245,242,0.12) 100%)'
              : 'radial-gradient(ellipse 76% 66% at 50% 45%, rgba(17,19,24,0.94) 36%, rgba(17,19,24,0.48) 82%, rgba(17,19,24,0.12) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1260px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10 py-4 sm:py-5">
          {/* Left clean high-readability column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="hero-stagger inline-flex items-center rounded-full border border-[var(--line-strong)] bg-[var(--bg-raised)] px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
              Ficha Técnica Informativa · 100% Eléctrico
            </span>

            <h1 className="hero-stagger mt-3.5 font-display-wide text-[clamp(3rem,6vw,4.6rem)] leading-[0.95] text-[var(--ink-strong)]">
              JMEV <span className="text-[var(--accent)]">EV2</span>
            </h1>

            <p className="hero-stagger mt-2.5 text-[clamp(1.35rem,2.4vw,1.95rem)] leading-[1.16] text-[var(--ink-strong)]">
              <span className="font-display-title">Auto 100% eléctrico,</span>{' '}
              <span className="font-editorial-italic text-[1.15em] text-[var(--accent)]">
                práctico y fácil de ver.
              </span>
            </p>

            {/* Clear high-contrast price + legal note */}
            <div className="hero-stagger mt-5 w-full rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-raised)] p-4 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--muted)]">
                  Precio vigente hoy
                </span>
                <span className="font-display-wide text-3xl text-[var(--ink-strong)] hud-value">
                  {COMMERCIAL_CONFIG.priceFormatted}
                </span>
              </div>
              <p className="mt-2 flex items-start gap-2 text-xs sm:text-[13px] leading-snug text-[var(--muted)]">
                <Info className="h-4 w-4 shrink-0 text-[var(--accent)] mt-0.5" aria-hidden="true" />
                <span>
                  {COMMERCIAL_CONFIG.priceNote} {COMMERCIAL_CONFIG.legalDisclaimer}
                </span>
              </p>
            </div>

            {/* Big obvious buttons (min 48px) */}
            <div className="hero-stagger mt-5 flex flex-wrap items-center gap-3 w-full">
              <button
                type="button"
                onClick={() => onNavigate('explorar')}
                className="inline-flex min-h-[48px] flex-1 sm:flex-initial cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--invert-bg)] px-6 py-3 text-sm sm:text-base font-semibold text-[var(--invert-fg)] shadow-sm transition-opacity hover:opacity-90"
              >
                <span>Ver en 360° y Rayos-X</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('ficha')}
                className="inline-flex min-h-[48px] flex-1 sm:flex-initial cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-raised)] px-5 py-3 text-sm sm:text-base font-semibold text-[var(--ink-strong)] transition-colors hover:bg-[var(--bg-sunken)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Ficha completa</span>
              </button>
            </div>

            {/* Warranty highlights */}
            <div className="hero-stagger mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                Garantía: <strong className="text-[var(--ink-strong)]">{COMMERCIAL_CONFIG.vehicleWarranty}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-[var(--accent-cobalt)] shrink-0" aria-hidden="true" />
                Batería: <strong className="text-[var(--ink-strong)]">{COMMERCIAL_CONFIG.batteryWarranty}</strong>
              </span>
            </div>
          </div>

          {/* Right LARGE photo-first Studio Card with big labeled color buttons */}
          <div className="hero-stagger lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white p-3.5 sm:p-5 shadow-[var(--card-shadow)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white">
                {OFFICIAL_COLORS.map((color) => (
                  <img
                    key={color.id}
                    src={color.imageSrc}
                    alt={`JMEV EV2 en color ${color.name}`}
                    className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                      color.id === selectedColor.id
                        ? 'opacity-100 z-10'
                        : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  />
                ))}
              </div>

              {/* Big obvious labeled color buttons for older users */}
              <div className="no-print mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-3">
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="radiogroup"
                  aria-label="Elegir color del auto"
                >
                  {OFFICIAL_COLORS.map((c) => {
                    const active = c.id === selectedColor.id;
                    return (
                      <button
                        key={c.id}
                        role="radio"
                        aria-checked={active}
                        type="button"
                        onClick={() => onSelectColor(c)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                          active
                            ? 'border-[#111319] bg-[#111319] text-white'
                            : 'border-black/20 bg-[#f6f5f2] text-[#111319] hover:border-black/45'
                        }`}
                      >
                        <span
                          className="flex h-5 w-5 items-center justify-center rounded-full border border-black/25"
                          style={{ backgroundColor: c.swatchHex }}
                        >
                          {active && (
                            <Check
                              className="h-3 w-3"
                              style={{ color: c.id === 'negro' ? '#ffffff' : '#0b0d12' }}
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('explorar')}
                  className="min-h-[44px] cursor-pointer rounded-full bg-[#00827d] px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Girar 360° →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* High-contrast 4-KPI Strip */}
        <div className="mt-4 overflow-hidden rounded-2xl bg-[#111319] text-white shadow-md">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-white/12">
            {HERO_METRICS.map((m) => (
              <div key={m.code} className="px-4 sm:px-6 py-4">
                <div className="hud-label text-[11px] text-[#29d3c7]">{m.code}</div>
                <div className="mt-1 font-display-wide text-2xl sm:text-3xl text-white hud-value">
                  {m.decimals > 0
                    ? m.value.toFixed(m.decimals).replace('.', ',')
                    : m.value}
                  {m.suffix}
                </div>
                <p className="mt-1 text-xs sm:text-sm text-white/80 leading-snug">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
