import React from 'react';
import { ArrowUpRight, MessageCircle, Printer } from 'lucide-react';
import { COMMERCIAL_CONFIG, OfficialColorOption } from '../config/ev2Specs';
import { JmevEmblem, SantaRosaMark } from './BrandMarks';

interface ClosingBandProps {
  selectedColor: OfficialColorOption;
  whatsappHref: string;
  onPrint: () => void;
  onNavigate: (id: string) => void;
}

export const ClosingBand: React.FC<ClosingBandProps> = ({
  selectedColor,
  whatsappHref,
  onPrint,
  onNavigate,
}) => {
  return (
    <footer id="contacto" className="pt-4 pb-10">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-[#12141a] text-white p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#29d3c7]">
                JMEV EV2 · {COMMERCIAL_CONFIG.priceFormatted}
              </div>

              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.03] text-white">
                <span className="font-display-wide">¿Te imaginás manejando</span>{' '}
                <span className="font-editorial-italic text-[1.12em] text-[#29d3c7]">
                  tu nuevo eléctrico?
                </span>
              </h2>

              <p className="mt-3 max-w-xl text-sm text-white/70 leading-relaxed">
                Consultá disponibilidad en{' '}
                <strong className="text-white">{selectedColor.name}</strong>, pedí asesoramiento
                comercial o guardá esta ficha oficial en PDF.
              </p>

              <div className="no-print mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#29d3c7] px-5 py-3 text-xs sm:text-sm font-semibold text-[#060708] transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar por WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onPrint}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Imprimir / PDF</span>
                </button>
              </div>
            </div>

            {/* Right compact summary card */}
            <div className="lg:col-span-5 rounded-2xl border border-white/12 bg-white/[0.04] p-5">
              <div className="flex items-center justify-between border-b border-white/12 pb-3.5">
                <JmevEmblem className="h-6 w-auto text-white" />
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-white/40"
                    style={{ backgroundColor: selectedColor.swatchHex }}
                  />
                  {selectedColor.name}
                </span>
              </div>

              <div className="mt-3.5 space-y-2 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Autonomía / Carga</span>
                  <span className="font-semibold text-white">200 km CLTC · CCS2 AC+DC</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Garantía vehículo</span>
                  <span className="font-semibold text-white">{COMMERCIAL_CONFIG.vehicleWarranty}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Garantía batería</span>
                  <span className="font-semibold text-[#29d3c7]">{COMMERCIAL_CONFIG.batteryWarranty}</span>
                </div>
              </div>

              <div className="mt-4 border-t border-white/12 pt-4 flex items-center justify-between">
                <SantaRosaMark className="text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Slim bottom bar */}
        <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-[var(--muted)]">
          <span>JMEV EV2 · Ficha técnica oficial interactiva · Respalda Santa Rosa</span>
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="cursor-pointer font-semibold text-[var(--ink-strong)] hover:text-[var(--accent)]"
          >
            Volver arriba ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
