import React from 'react';
import { ArrowUpRight, Moon, Printer, Sun } from 'lucide-react';
import { NAV_SECTIONS } from '../config/ev2Specs';
import { JmevEmblem } from './BrandMarks';

interface EditorialHeaderProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
  onPrint: () => void;
  whatsappHref: string;
}

export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onNavigate,
  onPrint,
  whatsappHref,
}) => {
  return (
    <header
      className="no-print fixed inset-x-0 top-0 z-50 h-14 hairline-b backdrop-blur-md transition-colors duration-200"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 94%, transparent)' }}
    >
      <div className="mx-auto flex h-full max-w-[1260px] items-center justify-between px-4 sm:px-6">
        {/* Left brand + friendly model pill */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="flex cursor-pointer items-center gap-2 rounded-full py-1.5 pr-2 text-[var(--ink-strong)] transition-opacity hover:opacity-80"
            aria-label="Volver al inicio JMEV EV2"
          >
            <JmevEmblem className="h-5 w-auto" />
          </button>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-raised)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            EV2 · 100% Eléctrico
          </span>
        </div>

        {/* Center friendly pill navigation */}
        <nav
          aria-label="Secciones principales"
          className="hidden md:flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg-raised)] p-1"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink-strong)]'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Right utilities + CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-raised)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--line-strong)]"
            title="Imprimir o guardar ficha en PDF"
            aria-label="Imprimir o guardar ficha en PDF"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">PDF</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--ink-strong)] transition-colors hover:border-[var(--line-strong)]"
            title={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
            aria-label={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
          >
            {theme === 'light' ? (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--invert-bg)] px-4 text-xs font-semibold text-[var(--invert-fg)] transition-opacity hover:opacity-90"
          >
            <span>Consultar</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};
