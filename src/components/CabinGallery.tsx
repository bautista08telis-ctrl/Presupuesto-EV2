import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CABIN_GALLERY } from '../config/ev2Specs';

export const CabinGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const activeItem = activeIndex !== null ? CABIN_GALLERY[activeIndex] : null;

  const openModal = (index: number, triggerEl: HTMLButtonElement) => {
    openerRef.current = triggerEl;
    setIsZoomed(false);
    setActiveIndex(index);
  };

  const closeModal = () => {
    setActiveIndex(null);
    setIsZoomed(false);
    window.requestAnimationFrame(() => {
      openerRef.current?.focus();
    });
  };

  const stepModal = (delta: number) => {
    setIsZoomed(false);
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + CABIN_GALLERY.length) % CABIN_GALLERY.length;
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepModal(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepModal(-1);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex]);

  return (
    <section id="cabina" className="py-8 sm:py-11">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)]">
              Interior y Tecnología
            </span>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.06] text-[var(--ink-strong)]">
              <span className="font-display-wide">Cabina digital</span>{' '}
              <span className="font-editorial-italic text-[1.14em] text-[var(--accent)]">
                con pantalla de 9&quot;.
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            Tocá cualquier foto para ampliarla con zoom.
          </p>
        </div>

        {/* Compact friendly Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CABIN_GALLERY.map((item, idx) => {
            const isHeroTile = idx === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => openModal(idx, e.currentTarget)}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:shadow-md ${
                  isHeroTile ? 'sm:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#12141a] ${
                    isHeroTile ? 'aspect-[16/9]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={`${item.title} — JMEV EV2`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-sm"
                    style={{ backgroundColor: item.accentHex }}
                  >
                    {item.tag}
                  </span>
                  <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform group-hover:scale-105">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-display-title text-sm sm:text-base text-[var(--ink-strong)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--line)]">
                    <span className="text-[11px] text-[var(--faint)] truncate">{item.specRef}</span>
                    <span className="text-[11px] font-semibold text-[var(--accent)] whitespace-nowrap shrink-0">
                      Ampliar ↗
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Rounded Lightbox Modal with Zoom 1x/2x */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-[#06070a]/88 p-4 sm:p-8 backdrop-blur-md"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#12141a] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#29d3c7] px-2.5 py-0.5 hud-value text-[10px] font-bold text-[#060708]">
                  {activeItem.code} / 07
                </span>
                <span id="lightbox-title" className="font-display-title text-sm sm:text-base">
                  {activeItem.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 text-xs font-semibold text-white/90 transition-colors hover:bg-white hover:text-[#0d0f14]"
                  aria-pressed={isZoomed}
                >
                  {isZoomed ? (
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{isZoomed ? '1×' : 'Zoom 2×'}</span>
                </button>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Cerrar galería"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#0d0f14]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#08090c] flex items-center justify-center min-h-[280px] sm:min-h-[420px]">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                onClick={() => setIsZoomed((z) => !z)}
                className={`max-h-[64vh] w-auto object-contain transition-transform duration-300 ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              />

              <button
                type="button"
                onClick={() => stepModal(-1)}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#12141a]/90 text-white transition-colors hover:bg-[#29d3c7] hover:text-[#060708]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => stepModal(1)}
                aria-label="Foto siguiente"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#12141a]/90 text-white transition-colors hover:bg-[#29d3c7] hover:text-[#060708]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 px-5 py-3.5">
              <p className="max-w-2xl text-xs sm:text-sm text-white/75">{activeItem.caption}</p>
              <span className="rounded-full bg-[#29d3c7]/15 px-3 py-1 text-[11px] font-semibold text-[#29d3c7]">
                {activeItem.specRef}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
