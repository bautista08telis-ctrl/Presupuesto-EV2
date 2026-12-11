import React from 'react';
import { MessageCircle, Moon, Printer, Sun } from 'lucide-react';
import { COMMERCIAL_CONFIG, NAV_SECTIONS } from '../config/ev2Specs';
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
      className="no-print fixed inset-x-0 top-0 z-50 h-16 hairline-b backdrop-blur-md transition-colors duration-200"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 96%, transparent)' }}
    >
      <div className="mx-auto flex h-full max-w-[1260px] items-center justify-between gap-2 px-4 sm:px-6">
        {/* Left brand */}
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full py-1.5 pr-2 text-[var(--ink-strong)] transition-opacity hover:opacity-80"
          aria-label="Volver al inicio JMEV EV2"
        >
          <JmevEmblem className="h-6 w-auto" />
          <span className="hidden xl:inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--bg-raised)] px-2.5 py-0.5 text-xs font-semibold text-[var(--muted)]">
            EV2 Eléctrico
          </span>
        </button>

        {/* Center clear navigation pills */}
        <nav
          aria-label="Secciones principales"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg-raised)] p-1"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`min-h-[38px] cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-150 ${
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

        {/* Right big clear controls + dark mode + Bautista WhatsApp */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--bg-raised)] px-3.5 text-sm font-semibold text-[var(--ink-strong)] transition-colors hover:bg-[var(--bg-sunken)]"
            title="Imprimir o guardar ficha en PDF"
            aria-label="Imprimir o guardar ficha en PDF"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">PDF</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--bg-raised)] text-[var(--ink-strong)] transition-colors hover:bg-[var(--bg-sunken)]"
            title={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
            aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#15803d] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">
              {COMMERCIAL_CONFIG.advisorName} · {COMMERCIAL_CONFIG.whatsappDisplay}
            </span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};
