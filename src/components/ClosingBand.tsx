import React from 'react';
import { ArrowUpRight, Info, MessageCircle, Printer } from 'lucide-react';
import { COMMERCIAL_CONFIG, OfficialColorOption } from '../config/ev2Specs';
import { JmevEmblem } from './BrandMarks';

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
    <footer id="contacto" className="pt-4 pb-24">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-[#111319] text-white p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1 text-xs font-semibold text-[#29d3c7]">
                Asesor: {COMMERCIAL_CONFIG.advisorName} · {COMMERCIAL_CONFIG.whatsappDisplay}
              </div>

              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] leading-[1.05] text-white">
                <span className="font-display-wide">¿Tenés alguna consulta</span>{' '}
                <span className="font-editorial-italic text-[1.12em] text-[#29d3c7]">
                  sobre el JMEV EV2?
                </span>
              </h2>

              <p className="mt-3 max-w-xl text-base text-white/80 leading-relaxed">
                Escribime directo por WhatsApp para confirmar stock en color{' '}
                <strong className="text-white">{selectedColor.name}</strong> o coordinar una visita.
              </p>

              <div className="no-print mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full bg-[#16a34a] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#15803d]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>
                    WhatsApp {COMMERCIAL_CONFIG.advisorName} · {COMMERCIAL_CONFIG.whatsappDisplay}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onPrint}
                  className="inline-flex min-h-[50px] cursor-pointer items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Imprimir / PDF</span>
                </button>
              </div>
            </div>

            {/* Right Clean Summary */}
            <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-white/[0.05] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <JmevEmblem className="h-6 w-auto text-white" />
                <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-white">
                  <span
                    className="h-3 w-3 rounded-full border border-white/40"
                    style={{ backgroundColor: selectedColor.swatchHex }}
                  />
                  {selectedColor.name}
                </span>
              </div>

              <div className="mt-4 space-y-2.5 text-sm sm:text-base">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Precio vigente hoy</span>
                  <span className="font-display-wide text-xl text-white hud-value">
                    {COMMERCIAL_CONFIG.priceFormatted}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Autonomía (CLTC)</span>
                  <span className="font-semibold text-white">200 km · CCS2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Garantía vehículo</span>
                  <span className="font-semibold text-white">{COMMERCIAL_CONFIG.vehicleWarranty}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Garantía batería</span>
                  <span className="font-semibold text-[#29d3c7]">{COMMERCIAL_CONFIG.batteryWarranty}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mandatory legal & price disclaimer inside footer */}
          <div className="mt-6 flex items-start gap-2.5 border-t border-white/15 pt-4 text-xs sm:text-sm text-white/75">
            <Info className="h-4 w-4 shrink-0 text-[#29d3c7] mt-0.5" aria-hidden="true" />
            <span>
              {COMMERCIAL_CONFIG.priceNote} {COMMERCIAL_CONFIG.legalDisclaimer}
            </span>
          </div>
        </div>

        <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-3 px-2 text-sm text-[var(--muted)]">
          <span>JMEV EV2 · Ficha técnica informativa</span>
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="min-h-[40px] cursor-pointer font-semibold text-[var(--ink-strong)] hover:text-[var(--accent)]"
          >
            Volver arriba ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
