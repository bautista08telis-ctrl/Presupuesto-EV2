import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Check, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import {
  COMMERCIAL_CONFIG,
  HERO_METRICS,
  OFFICIAL_COLORS,
  OfficialColorOption,
} from '../config/ev2Specs';
import { OrbitalHeroCanvas } from './OrbitalHeroCanvas';
import { SantaRosaMark } from './BrandMarks';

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
        y: 14,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      const counters = el.querySelectorAll<HTMLElement>('[data-counter-target]');
      counters.forEach((node) => {
        const target = parseFloat(node.dataset.counterTarget || '0');
        const decimals = parseInt(node.dataset.counterDecimals || '0', 10);
        const suffix = node.dataset.counterSuffix || '';
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.15,
          delay: 0.2,
          ease: 'power3.out',
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? obj.val.toFixed(decimals).replace('.', ',')
                : Math.round(obj.val).toString();
            node.textContent = `${formatted}${suffix}`;
          },
        });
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
      {/* Subtle Three.js WebGL orbital rings behind hero */}
      <OrbitalHeroCanvas theme={theme} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            theme === 'light'
              ? 'radial-gradient(ellipse 72% 62% at 50% 45%, rgba(246,245,242,0.92) 32%, rgba(246,245,242,0.35) 80%, rgba(246,245,242,0.08) 100%)'
              : 'radial-gradient(ellipse 72% 62% at 50% 45%, rgba(17,19,24,0.92) 32%, rgba(17,19,24,0.38) 80%, rgba(17,19,24,0.08) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1260px] px-4 sm:px-6">
        {/* Main compact 2-column editorial hero */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 py-4 sm:py-6">
          {/* Left friendly sales-focused copy */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="hero-stagger inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-raised)] px-3.5 py-1.5 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[var(--ink-strong)]">
                Ficha Oficial · {COMMERCIAL_CONFIG.priceFormatted}
              </span>
              <span className="text-[var(--line-strong)]">·</span>
              <span className="text-xs text-[var(--muted)]">Respalda Santa Rosa</span>
            </div>

            <h1 className="hero-stagger mt-4 font-display-wide text-[clamp(2.85rem,6vw,4.75rem)] leading-[0.94] text-[var(--ink-strong)]">
              JMEV <span className="text-[var(--accent)]">EV2</span>
            </h1>

            <p className="hero-stagger mt-3 text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.12] text-[var(--ink-strong)]">
              <span className="font-display-title">Tu eléctrico urbano,</span>{' '}
              <span className="font-editorial-italic text-[1.14em] text-[var(--accent)]">
                simple, ágil y súper equipado.
              </span>
            </p>

            <p className="hero-stagger mt-3.5 max-w-lg text-sm sm:text-[15px] leading-relaxed text-[var(--muted)]">
              5 puertas compactas en 3,5 metros, <strong>200 km de autonomía</strong>, pantalla
              táctil de 9&quot;, carga rápida <strong>AC+DC CCS2</strong> y doble airbag de serie.
            </p>

            {/* Warm pill CTAs */}
            <div className="hero-stagger mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('explorar')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--invert-bg)] px-5 py-3 text-xs sm:text-sm font-semibold text-[var(--invert-fg)] shadow-sm transition-opacity hover:opacity-90"
              >
                <span>Explorar en 360° y Rayos-X</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('ficha')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--bg-raised)] px-5 py-3 text-xs sm:text-sm font-semibold text-[var(--ink-strong)] transition-colors hover:bg-[var(--bg-sunken)]"
              >
                <span>Ver ficha (35 datos)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Trust warranty chips */}
            <div className="hero-stagger mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--muted)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                Auto: <strong className="text-[var(--ink-strong)]">{COMMERCIAL_CONFIG.vehicleWarranty}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-[var(--accent-cobalt)]" aria-hidden="true" />
                Batería: <strong className="text-[var(--ink-strong)]">{COMMERCIAL_CONFIG.batteryWarranty}</strong>
              </span>
            </div>
          </div>

          {/* Right Studio Car Card with instant 3-color switcher built right in */}
          <div className="hero-stagger lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white p-3 sm:p-4 shadow-[var(--card-shadow)]">
              <div className="flex items-center justify-between px-1 pb-2 text-[#16181d]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f2ee] px-3 py-1 text-[11px] font-semibold text-[#1b1d24]">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: selectedColor.swatchHex }}
                  />
                  {selectedColor.name}
                </span>
                <SantaRosaMark className="text-[#16181d] scale-90 origin-right" />
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white">
                {OFFICIAL_COLORS.map((color) => (
                  <img
                    key={color.id}
                    src={color.imageSrc}
                    alt={`JMEV EV2 en acabado ${color.name}`}
                    className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                      color.id === selectedColor.id
                        ? 'opacity-100 z-10'
                        : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  />
                ))}
              </div>

              {/* Quick friendly color dots + 360 jump inside Hero card */}
              <div className="no-print mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-black/8 pt-2.5 px-1">
                <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Elegir color en portada">
                  <span className="mr-1 text-[11px] font-medium text-black/55">Colores:</span>
                  {OFFICIAL_COLORS.map((c) => {
                    const active = c.id === selectedColor.id;
                    return (
                      <button
                        key={c.id}
                        role="radio"
                        aria-checked={active}
                        type="button"
                        onClick={() => onSelectColor(c)}
                        title={c.name}
                        aria-label={`Ver color ${c.name}`}
                        className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-105 ${
                          active
                            ? 'ring-2 ring-[#009c96] ring-offset-2 border-black/30'
                            : 'border-black/20'
                        }`}
                        style={{ backgroundColor: c.swatchHex }}
                      >
                        {active && (
                          <Check
                            className="h-3.5 w-3.5"
                            style={{ color: c.id === 'negro' ? '#ffffff' : '#0e1015' }}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('explorar')}
                  className="cursor-pointer rounded-full bg-[#12141a] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#009c96]"
                >
                  Girar 360° →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek compact Obsidian 4-KPI Bar */}
        <div className="mt-4 overflow-hidden rounded-2xl bg-[#12141a] text-white shadow-md">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-white/10">
            {HERO_METRICS.map((m) => (
              <div key={m.code} className="px-4 sm:px-6 py-4">
                <div className="hud-label text-[10px] text-[#29d3c7]">{m.code}</div>
                <div
                  className="mt-1 font-display-wide text-xl sm:text-2xl lg:text-[26px] text-white hud-value"
                  data-counter-target={m.value}
                  data-counter-decimals={m.decimals}
                  data-counter-suffix={m.suffix}
                >
                  {m.decimals > 0
                    ? m.value.toFixed(m.decimals).replace('.', ',')
                    : m.value}
                  {m.suffix}
                </div>
                <p className="mt-0.5 text-[11px] text-white/60 leading-snug">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
