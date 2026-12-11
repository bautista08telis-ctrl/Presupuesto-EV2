import React, { useMemo, useState } from 'react';
import { Check, Printer, Search, ShieldCheck, X, Zap } from 'lucide-react';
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
    <section id="ficha" className="py-8 sm:py-11">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        {/* Compact Heading + Print */}
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)]">
              Ficha Técnica Oficial · 35 Datos
            </span>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.06] text-[var(--ink-strong)]">
              <span className="font-display-wide">Todo al detalle,</span>{' '}
              <span className="font-editorial-italic text-[1.14em] text-[var(--accent)]">
                claro y verificable.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onPrint}
            className="no-print inline-flex cursor-pointer items-center gap-2 self-start sm:self-end rounded-full border border-[var(--line-strong)] bg-[var(--bg-raised)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-strong)] transition-colors hover:bg-[var(--invert-bg)] hover:text-[var(--invert-fg)]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Imprimir / Guardar PDF</span>
          </button>
        </div>

        {/* Compact Dimension Blueprint Strip */}
        <div className="print-break-avoid mb-5 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] p-4 sm:p-5">
          <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
            {[
              { label: 'Largo total', value: '3.500 mm' },
              { label: 'Entre ejes', value: '2.340 mm', accent: true },
              { label: 'Ancho × Alto', value: '1.646 × 1.456' },
              { label: 'Peso / Rodado', value: '890 kg · R14' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5"
              >
                <div className="text-[11px] text-[var(--muted)]">{stat.label}</div>
                <div
                  className={`mt-0.5 hud-value text-sm sm:text-base font-semibold ${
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
              className="w-full max-w-[470px] h-auto text-[var(--ink-strong)]"
              role="img"
              aria-label="Medidas oficiales del JMEV EV2: 3500 mm largo, 1456 mm alto y 2340 mm entre ejes"
            >
              <g stroke="var(--accent)" strokeWidth="1.2">
                <line x1="95" y1="20" x2="545" y2="20" />
                <line x1="95" y1="14" x2="95" y2="26" />
                <line x1="545" y1="14" x2="545" y2="26" />
              </g>
              <rect x="266" y="9" width="108" height="20" rx="10" fill="var(--bg-raised)" stroke="var(--accent)" strokeWidth="1" />
              <text x="320" y="23" textAnchor="middle" fill="currentColor" fontFamily="Geist Mono, monospace" fontSize="10" fontWeight="600">
                3.500 MM
              </text>

              <path
                d="M112 142 L100 128 C98 118 103 102 122 92 L178 80 L248 40 C272 32 398 32 452 46 C492 57 518 86 536 116 L542 140 C542 146 535 150 525 150 L486 150 C484 127 466 110 443 110 C420 110 402 127 400 150 L236 150 C234 127 216 110 193 110 C170 110 152 127 150 150 L120 150 C115 150 112 146 112 142 Z"
                stroke="currentColor"
                strokeWidth="2"
                fill="var(--bg-raised)"
              />
              <path
                d="M196 80 L256 48 C282 42 386 42 432 52 L458 80 Z"
                stroke="var(--accent)"
                strokeWidth="1.4"
                fill="var(--accent)"
                fillOpacity="0.14"
              />
              <line x1="334" y1="44" x2="328" y2="80" stroke="currentColor" strokeWidth="1.5" />

              <circle cx="193" cy="148" r="22" stroke="currentColor" strokeWidth="2.2" fill="var(--bg)" />
              <circle cx="193" cy="148" r="10" stroke="var(--accent)" strokeWidth="1.4" />
              <circle cx="443" cy="148" r="22" stroke="currentColor" strokeWidth="2.2" fill="var(--bg)" />
              <circle cx="443" cy="148" r="10" stroke="var(--accent)" strokeWidth="1.4" />

              <rect x="238" y="138" width="160" height="7" rx="3.5" fill="var(--accent)" fillOpacity="0.85" />
              <text x="318" y="132" textAnchor="middle" fill="var(--accent)" fontFamily="Geist Mono, monospace" fontSize="9" fontWeight="600">
                BATERÍA LITIO 15,86 KWH
              </text>

              <g stroke="var(--accent-cobalt)" strokeWidth="1.2">
                <line x1="193" y1="190" x2="443" y2="190" />
                <line x1="193" y1="176" x2="193" y2="196" />
                <line x1="443" y1="176" x2="443" y2="196" />
              </g>
              <rect x="250" y="179" width="136" height="20" rx="10" fill="var(--bg-raised)" stroke="var(--accent-cobalt)" strokeWidth="1" />
              <text x="318" y="193" textAnchor="middle" fill="currentColor" fontFamily="Geist Mono, monospace" fontSize="9.5" fontWeight="600">
                ENTRE EJES 2.340 MM
              </text>
            </svg>
          </div>
        </div>

        {/* Friendly Filter Pills + Search */}
        <div className="no-print mb-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div role="tablist" aria-label="Filtrar categorías" className="flex flex-wrap gap-1.5">
            <button
              role="tab"
              aria-selected={activeCategory === 'all'}
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                  : 'border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--muted)] hover:text-[var(--ink-strong)]'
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
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                      : 'border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--muted)] hover:text-[var(--ink-strong)]'
                  }`}
                >
                  {cat.title} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <label htmlFor="spec-search-compact" className="sr-only">
              Buscar especificación
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--faint)]"
              aria-hidden="true"
            />
            <input
              id="spec-search-compact"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Buscar CCS2, ISOFIX, 9"...'
              className="w-full rounded-full border border-[var(--line-strong)] bg-[var(--bg-raised)] py-2 pl-9 pr-8 text-xs sm:text-sm text-[var(--ink-strong)] placeholder:text-[var(--faint)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[var(--faint)] hover:text-[var(--ink-strong)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Compact 2-Column Rounded Spec Cards */}
        {groupedCategories.length === 0 ? (
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] p-10 text-center">
            <p className="font-display-title text-base text-[var(--ink-strong)]">
              Sin coincidencias para &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 cursor-pointer rounded-full bg-[var(--invert-bg)] px-4 py-2 text-xs font-semibold text-[var(--invert-fg)]"
            >
              Ver las 35 especificaciones
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {groupedCategories.map((group) => (
              <div
                key={group.id}
                className="print-break-avoid overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] shadow-sm"
              >
                <div className="flex items-center justify-between bg-[#12141a] px-4 sm:px-5 py-3 text-white">
                  <h3 className="font-display-title text-sm sm:text-base">{group.title}</h3>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 hud-value text-[10px] text-[#29d3c7]">
                    {group.items.length} ítems
                  </span>
                </div>

                <dl className="divide-y divide-[var(--line)]">
                  {group.items.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 text-xs sm:text-sm"
                      style={
                        row.highlight
                          ? { backgroundColor: 'color-mix(in srgb, var(--accent) 5%, transparent)' }
                          : undefined
                      }
                    >
                      <dt className="text-[var(--ink)]">{row.label}</dt>
                      <dd className="shrink-0 text-right">
                        {row.included ? (
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]"
                            style={{
                              backgroundColor: 'color-mix(in srgb, var(--accent) 12%, transparent)',
                            }}
                          >
                            <Check className="h-3 w-3" aria-hidden="true" />
                            <span>De serie</span>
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

        {/* Compact Warranty & Price Bar */}
        <div className="print-break-avoid mt-5 grid grid-cols-1 md:grid-cols-3 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] divide-y md:divide-y-0 md:divide-x divide-[var(--line)] shadow-sm">
          <div className="p-4 sm:p-5 flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/12 text-[var(--accent)]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[11px] text-[var(--muted)]">Garantía vehículo</div>
              <div className="font-display-title text-sm sm:text-base text-[var(--ink-strong)]">
                {COMMERCIAL_CONFIG.vehicleWarranty}
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-cobalt)]/12 text-[var(--accent-cobalt)]">
              <Zap className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[11px] text-[var(--muted)]">Garantía batería litio</div>
              <div className="font-display-title text-sm sm:text-base text-[var(--ink-strong)]">
                {COMMERCIAL_CONFIG.batteryWarranty}
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 bg-[#12141a] text-white flex items-center justify-between">
            <div>
              <div className="text-[11px] text-[#29d3c7]">Precio oficial</div>
              <div className="font-display-wide text-xl sm:text-2xl hud-value">
                {COMMERCIAL_CONFIG.priceFormatted}
              </div>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-white/80">
              100% Eléctrico
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
