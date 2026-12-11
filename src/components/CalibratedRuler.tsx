import React from 'react';
import { NAV_SECTIONS } from '../config/ev2Specs';

interface CalibratedRulerProps {
  scrollProgress: number;
  activeSection: string;
  onNavigate: (id: string) => void;
}

export const CalibratedRuler: React.FC<CalibratedRulerProps> = ({
  scrollProgress,
  activeSection,
  onNavigate,
}) => {
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  const pct = Math.round(clamped * 100);

  return (
    <aside
      aria-label="Indicador de recorrido"
      className="no-print fixed right-4 top-1/2 z-40 hidden 2xl:flex -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-[var(--line)] px-2 py-3.5 shadow-sm backdrop-blur-md"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg-raised) 88%, transparent)' }}
    >
      <span className="hud-value text-[10px] font-semibold text-[var(--accent)]">
        {String(pct).padStart(2, '0')}%
      </span>

      <div className="flex flex-col items-center gap-2">
        {NAV_SECTIONS.map((sec) => {
          const active = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onNavigate(sec.id)}
              title={sec.label}
              aria-label={`Ir a ${sec.label}`}
              className="group relative flex h-5 w-5 cursor-pointer items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? 'h-4 w-2 bg-[var(--accent)]'
                    : 'h-1.5 w-1.5 bg-[var(--line-strong)] group-hover:bg-[var(--ink-strong)]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
};
