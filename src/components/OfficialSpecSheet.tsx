import React, { useMemo, useState } from 'react';
import { Check, Info, Printer, Search, ShieldCheck, X, Zap } from 'lucide-react';
import {
  COMMERCIAL_CONFIG,
  OFFICIAL_SPECS,
  SPEC_CATEGORIES,
  SpecCategoryId,
} from '../config/ev2Specs';

interface OfficialSpecSheetProps {
  onPrint: () => void;
}

export const OfficialSpecSheet: React.FC<OfficialSpecSheetProps> = ({ onPrint }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | SpecCategoryId>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredSpecs = useMemo(() => {
    return OFFICIAL_SPECS.filter((item) => {
      const catOk = activeCategory === 'all' || item.category === activeCategory;
      if (!catOk) return false;
      if (!normalizedQuery) return true;
      return (
        item.label.toLowerCase().includes(normalizedQuery) ||
        item.value.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeCategory, normalizedQuery]);

  const groupedCategories = useMemo(() => {
    return SPEC_CATEGORIES.map((cat) => ({
      ...cat,
      items: filteredSpecs.filter((s) => s.category === cat.id),
    })).filter((g) => g.items.length > 0);
  }, [filteredSpecs]);

  return (
    <section id="ficha" className="py-8 sm:py-10">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.06] text-[var(--ink-strong)]">
              <span className="font-display-wide">Ficha técnica</span>{' '}
              <span className="font-editorial-italic text-[1.14em] text-[var(--accent)]">
                completa (35 datos).
              </span>
            </h2>
            <p className="mt-1.5 text-base text-[var(--muted)]">
              Elegí una categoría o buscá cualquier dato puntual de la ficha.
            </p>
          </div>

          <button
            type="button"
            onClick={onPrint}
            className="no-print inline-flex min-h-[46px] cursor-pointer items-center gap-2 self-start sm:self-end rounded-full border border-[var(--line-strong)] bg-[var(--bg-raised)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-strong)] transition-colors hover:bg-[var(--invert-bg)] hover:text-[var(--invert-fg)]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Imprimir / Guardar PDF</span>
          </button>
        </div>

        {/* Compact Dimension Visual */}
        <div className="print-break-avoid mb-5 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] p-4 sm:p-5">
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              { label: 'Largo', value: '3500 mm' },
              { label: 'Distancia entre ejes', value: '2340 mm', accent: true },
              { label: 'Ancho × Alto', value: '1646 × 1456 mm' },
              { label: 'Peso / Neumáticos', value: '890 kg · R14' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3"
              >
                <div className="text-xs font-medium text-[var(--muted)]">{stat.label}</div>
                <div
                  className={`mt-0.5 hud-value text-base font-semibold ${
                    stat.accent ? 'text-[var(--accent)]' : 'text-[var(--ink-strong)]'
                  }`}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 flex items-center justify-center rounded-xl bg-[var(--bg)] px-4 py-3">
            <svg
              viewBox="0 0 640 205"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-[460px] h-auto text-[var(--ink-strong)]"
              role="img"
              aria-label="Medidas oficiales del JMEV EV2: 3500 mm largo, 1456 mm alto y 2340 mm entre ejes"
            >
              <g stroke="var(--accent)" strokeWidth="1.4">
                <line x1="95" y1="20" x2="545" y2="20" />
                <line x1="95" y1="14" x2="95" y2="26" />
                <line x1="545" y1="14" x2="545" y2="26" />
              </g>
              <rect x="262" y="8" width="116" height="22" rx="11" fill="var(--bg-raised)" stroke="var(--accent)" strokeWidth="1.2" />
              <text x="320" y="23" textAnchor="middle" fill="currentColor" fontFamily="Geist Mono, monospace" fontSize="11" fontWeight="600">
                3500 MM
              </text>

              <path
                d="M112 142 L100 128 C98 118 103 102 122 92 L178 80 L248 40 C272 32 398 32 452 46 C492 57 518 86 536 116 L542 140 C542 146 535 150 525 150 L486 150 C484 127 466 110 443 110 C420 110 402 127 400 150 L236 150 C234 127 216 110 193 110 C170 110 152 127 150 150 L120 150 C115 150 112 146 112 142 Z"
                stroke="currentColor"
                strokeWidth="2.2"
                fill="var(--bg-raised)"
              />
              <path
                d="M196 80 L256 48 C282 42 386 42 432 52 L458 80 Z"
                stroke="var(--accent)"
                strokeWidth="1.5"
                fill="var(--accent)"
                fillOpacity="0.14"
              />
              <line x1="334" y1="44" x2="328" y2="80" stroke="currentColor" strokeWidth="1.6" />

              <circle cx="193" cy="148" r="22" stroke="currentColor" strokeWidth="2.2" fill="var(--bg)" />
              <circle cx="193" cy="148" r="10" stroke="var(--accent)" strokeWidth="1.5" />
              <circle cx="443" cy="148" r="22" stroke="currentColor" strokeWidth="2.2" fill="var(--bg)" />
              <circle cx="443" cy="148" r="10" stroke="var(--accent)" strokeWidth="1.5" />

              <rect x="238" y="138" width="160" height="8" rx="4" fill="var(--accent)" fillOpacity="0.88" />
              <text x="318" y="132" textAnchor="middle" fill="var(--accent)" fontFamily="Geist Mono, monospace" fontSize="9.5" fontWeight="600">
                BATERÍA LITIO 15,86 KWH
              </text>

              <g stroke="var(--accent-cobalt)" strokeWidth="1.4">
                <line x1="193" y1="190" x2="443" y2="190" />
                <line x1="193" y1="176" x2="193" y2="196" />
                <line x1="443" y1="176" x2="443" y2="196" />
              </g>
              <rect x="244" y="178" width="148" height="22" rx="11" fill="var(--bg-raised)" stroke="var(--accent-cobalt)" strokeWidth="1.2" />
              <text x="318" y="193" textAnchor="middle" fill="currentColor" fontFamily="Geist Mono, monospace" fontSize="10" fontWeight="600">
                ENTRE EJES 2340 MM
              </text>
            </svg>
          </div>
        </div>

        {/* Big Clear Filter Pills + Search */}
        <div className="no-print mb-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div role="tablist" aria-label="Filtrar categorías" className="flex flex-wrap gap-2">
            <button
              role="tab"
              aria-selected={activeCategory === 'all'}
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                  : 'border border-[var(--line-strong)] bg-[var(--bg-raised)] text-[var(--ink-strong)] hover:bg-[var(--bg-sunken)]'
              }`}
            >
              Todas ({OFFICIAL_SPECS.length})
            </button>

            {SPEC_CATEGORIES.map((cat) => {
              const count = OFFICIAL_SPECS.filter((s) => s.category === cat.id).length;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                      : 'border border-[var(--line-strong)] bg-[var(--bg-raised)] text-[var(--ink-strong)] hover:bg-[var(--bg-sunken)]'
                  }`}
                >
                  {cat.title} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="spec-search-senior" className="sr-only">
              Buscar dato en la ficha
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
              aria-hidden="true"
            />
            <input
              id="spec-search-senior"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar (ej. CCS2, airbag, 9)..."
              className="min-h-[44px] w-full rounded-full border border-[var(--line-strong)] bg-[var(--bg-raised)] py-2 pl-10 pr-10 text-sm sm:text-base text-[var(--ink-strong)] placeholder:text-[var(--faint)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Borrar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1.5 text-[var(--muted)] hover:text-[var(--ink-strong)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* High-Readability 2-Column Official Spec Matrix */}
        {groupedCategories.length === 0 ? (
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] p-10 text-center">
            <p className="font-display-title text-lg text-[var(--ink-strong)]">
              No se encontraron datos con &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 min-h-[44px] cursor-pointer rounded-full bg-[var(--invert-bg)] px-5 py-2 text-sm font-semibold text-[var(--invert-fg)]"
            >
              Ver los 35 datos completos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {groupedCategories.map((group) => (
              <div
                key={group.id}
                className="print-break-avoid overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] shadow-sm"
              >
                <div className="flex items-center justify-between bg-[#111319] px-5 py-3.5 text-white">
                  <h3 className="font-display-title text-base sm:text-lg">{group.title}</h3>
                  <span className="rounded-full bg-white/15 px-3 py-0.5 hud-value text-xs text-[#29d3c7]">
                    {group.items.length} datos
                  </span>
                </div>

                <dl className="divide-y divide-[var(--line)]">
                  {group.items.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm sm:text-base"
                      style={
                        row.highlight
                          ? { backgroundColor: 'color-mix(in srgb, var(--accent) 6%, transparent)' }
                          : undefined
                      }
                    >
                      <dt className="text-[var(--ink-strong)] leading-snug">{row.label}</dt>
                      <dd className="shrink-0 text-right">
                        {row.included ? (
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs sm:text-sm font-semibold text-[var(--accent)]"
                            style={{
                              backgroundColor: 'color-mix(in srgb, var(--accent) 14%, transparent)',
                            }}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Incluido</span>
                          </span>
                        ) : (
                          <span
                            className={`hud-value font-semibold ${
                              row.highlight ? 'text-[var(--accent)]' : 'text-[var(--ink-strong)]'
                            }`}
                          >
                            {row.value}
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        )}

        {/* Official Warranty + Price + Disclaimer Box */}
        <div className="print-break-avoid mt-5 overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-raised)] shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
            <div className="p-5 flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs font-medium text-[var(--muted)]">Garantía del vehículo</div>
                <div className="font-display-title text-base sm:text-lg text-[var(--ink-strong)]">
                  {COMMERCIAL_CONFIG.vehicleWarranty}
                </div>
              </div>
            </div>

            <div className="p-5 flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-cobalt)]/15 text-[var(--accent-cobalt)]">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs font-medium text-[var(--muted)]">Garantía de batería</div>
                <div className="font-display-title text-base sm:text-lg text-[var(--ink-strong)]">
                  {COMMERCIAL_CONFIG.batteryWarranty}
                </div>
              </div>
            </div>

            <div className="p-5 bg-[#111319] text-white flex flex-col justify-center">
              <div className="text-xs font-medium text-[#29d3c7]">Precio vigente al día de hoy</div>
              <div className="font-display-wide text-2xl sm:text-3xl hud-value">
                {COMMERCIAL_CONFIG.priceFormatted}
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--line)] bg-[var(--bg)] px-5 py-3 flex items-start gap-2 text-xs sm:text-sm text-[var(--muted)]">
            <Info className="h-4 w-4 shrink-0 text-[var(--accent)] mt-0.5" aria-hidden="true" />
            <span>
              <strong>Importante:</strong> {COMMERCIAL_CONFIG.priceNote}{' '}
              {COMMERCIAL_CONFIG.legalDisclaimer}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
