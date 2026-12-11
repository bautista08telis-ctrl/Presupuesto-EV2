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
    <section id="cabina" className="py-8 sm:py-10">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <div className="mb-5">
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.06] text-[var(--ink-strong)]">
            <span className="font-display-wide">Fotos del interior</span>{' '}
            <span className="font-editorial-italic text-[1.14em] text-[var(--accent)]">
              y pantalla de 9&quot;.
            </span>
          </h2>
          <p className="mt-1.5 text-base text-[var(--muted)]">
            Tocá cualquier foto para verla en pantalla grande.
          </p>
        </div>

        {/* Photo-first compact gallery (lots of photo, minimal text) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                  className={`relative w-full overflow-hidden bg-[#111319] ${
                    isHeroTile ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={`${item.title} — JMEV EV2`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-sm"
                    style={{ backgroundColor: item.accentHex }}
                  >
                    {item.tag}
                  </span>
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <h3 className="font-display-title text-base text-[var(--ink-strong)]">
                    {item.title}
                  </h3>
                  <div className="mt-2.5 flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--line)]">
                    <span className="text-xs sm:text-sm text-[var(--muted)] truncate">
                      {item.specRef}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[var(--accent)] whitespace-nowrap shrink-0">
                      Agrandar ↗
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Big-button Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-[#06070a]/90 p-3 sm:p-6 backdrop-blur-md"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#111319] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#29d3c7] px-3 py-1 hud-value text-xs font-bold text-[#060708]">
                  Foto {activeItem.code} de 07
                </span>
                <span id="lightbox-title" className="font-display-title text-base sm:text-lg">
                  {activeItem.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0d0f14]"
                  aria-pressed={isZoomed}
                >
                  {isZoomed ? (
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{isZoomed ? 'Tamaño normal' : 'Acercar 2×'}</span>
                </button>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Cerrar foto"
                  className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-[#0d0f14] transition-opacity hover:opacity-90"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Cerrar</span>
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#08090c] flex items-center justify-center min-h-[300px] sm:min-h-[460px]">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                onClick={() => setIsZoomed((z) => !z)}
                className={`max-h-[70vh] w-auto object-contain transition-transform duration-300 ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              />

              <button
                type="button"
                onClick={() => stepModal(-1)}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white/30 bg-[#111319]/90 text-white transition-colors hover:bg-[#29d3c7] hover:text-[#060708]"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => stepModal(1)}
                aria-label="Foto siguiente"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white/30 bg-[#111319]/90 text-white transition-colors hover:bg-[#29d3c7] hover:text-[#060708]"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 px-5 py-3.5 text-sm text-white/85">
              <span>{activeItem.specRef}</span>
              <span className="text-xs text-white/60">Usá las flechas para pasar de foto</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
