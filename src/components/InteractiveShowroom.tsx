import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Cpu,
  MessageCircle,
  Palette,
  Pause,
  Play,
  Radar,
  RotateCw,
  ScanLine,
  Shield,
} from 'lucide-react';
import {
  COMMERCIAL_CONFIG,
  OFFICIAL_COLORS,
  OfficialColorOption,
  SPIN_PRESETS,
  XRAY_LAYERS,
  XRAY_PINS,
  XRayLayerId,
  XRayPin,
} from '../config/ev2Specs';

type ShowroomTab = 'spin' | 'xray' | 'colors';

const TOTAL_FRAMES = COMMERCIAL_CONFIG.spinFrameCount;

function frameSrc(index: number): string {
  const num = String(((index % TOTAL_FRAMES) + TOTAL_FRAMES) % TOTAL_FRAMES + 1).padStart(4, '0');
  return `./studio/frame_${num}.webp`;
}

const LAYER_ICONS: Record<XRayLayerId, React.ReactNode> = {
  powertrain: <Cpu className="h-4 w-4" aria-hidden="true" />,
  safety: <Shield className="h-4 w-4" aria-hidden="true" />,
  'rear-tech': <Radar className="h-4 w-4" aria-hidden="true" />,
};

const PIN_ACCENTS: Record<XRayPin['accent'], { bg: string; ring: string; text: string }> = {
  turquoise: { bg: '#29d3c7', ring: 'rgba(41, 211, 199, 0.35)', text: '#29d3c7' },
  cobalt: { bg: '#6ba8ff', ring: 'rgba(107, 168, 255, 0.35)', text: '#6ba8ff' },
  amber: { bg: '#fbbf24', ring: 'rgba(251, 191, 36, 0.35)', text: '#fbbf24' },
};

interface InteractiveShowroomProps {
  selectedColor: OfficialColorOption;
  onSelectColor: (color: OfficialColorOption) => void;
  whatsappHref: string;
}

export const InteractiveShowroom: React.FC<InteractiveShowroomProps> = ({
  selectedColor,
  onSelectColor,
  whatsappHref,
}) => {
  const [activeTab, setActiveTab] = useState<ShowroomTab>('spin');

  // 360° state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const frameRef = useRef<number>(0);
  const [activeFrame, setActiveFrame] = useState(0);
  const [isAutoSpin, setIsAutoSpin] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef<{ active: boolean; startX: number; startFrame: number }>({
    active: false,
    startX: 0,
    startFrame: 0,
  });

  // X-Ray state
  const [activeLayerId, setActiveLayerId] = useState<XRayLayerId>('powertrain');
  const [revealPercent, setRevealPercent] = useState<number>(100);
  const [selectedPinId, setSelectedPinId] = useState<string>('rx-motor');

  const activeLayer = useMemo(
    () => XRAY_LAYERS.find((l) => l.id === activeLayerId) ?? XRAY_LAYERS[0],
    [activeLayerId]
  );
  const layerPins = useMemo(
    () => XRAY_PINS.filter((p) => p.layer === activeLayerId),
    [activeLayerId]
  );
  const activePin = useMemo(
    () => layerPins.find((p) => p.id === selectedPinId) ?? layerPins[0],
    [layerPins, selectedPinId]
  );

  const drawFrame = useCallback((idx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const normalized = ((Math.round(idx) % TOTAL_FRAMES) + TOTAL_FRAMES) % TOTAL_FRAMES;
    const img = imagesRef.current[normalized] || imagesRef.current[0];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    let mounted = true;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameSrc(i);
      img.onload = () => {
        if (!mounted) return;
        imagesRef.current[i] = img;
        if (i === frameRef.current || i === 0) {
          drawFrame(frameRef.current);
        }
      };
    }
    return () => {
      mounted = false;
    };
  }, [drawFrame]);

  useEffect(() => {
    frameRef.current = activeFrame;
    if (activeTab === 'spin') {
      window.requestAnimationFrame(() => drawFrame(activeFrame));
    }
  }, [activeFrame, activeTab, drawFrame]);

  useEffect(() => {
    if (!isAutoSpin || activeTab !== 'spin') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsAutoSpin(false);
      return;
    }
    const id = window.setInterval(() => {
      setActiveFrame((prev) => (prev + 1) % TOTAL_FRAMES);
    }, 125);
    return () => window.clearInterval(id);
  }, [isAutoSpin, activeTab]);

  const stepFrame = useCallback((delta: number) => {
    setIsAutoSpin(false);
    setActiveFrame((prev) => ((prev + delta) % TOTAL_FRAMES + TOTAL_FRAMES) % TOTAL_FRAMES);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsAutoSpin(false);
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = { active: true, startX: e.clientX, startFrame: frameRef.current };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const frameDelta = Math.round(-dx / 18);
    const next =
      ((dragStateRef.current.startFrame + frameDelta) % TOTAL_FRAMES + TOTAL_FRAMES) %
      TOTAL_FRAMES;
    if (next !== frameRef.current) setActiveFrame(next);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepFrame(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepFrame(-1);
    } else if (e.key === ' ') {
      e.preventDefault();
      setIsAutoSpin((v) => !v);
    }
  };

  const handleSelectLayer = (layerId: XRayLayerId) => {
    setActiveLayerId(layerId);
    const firstPin = XRAY_PINS.find((p) => p.layer === layerId);
    if (firstPin) setSelectedPinId(firstPin.id);
    if (revealPercent < 40) setRevealPercent(100);
  };

  const isXRay = activeTab === 'xray';

  return (
    <section id="explorar" className="py-8 sm:py-10">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        {/* Heading + 1 short guiding sentence + Big Obvious Mode Buttons */}
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.06] text-[var(--ink-strong)]">
              <span className="font-display-wide">Miralo</span>{' '}
              <span className="font-editorial-italic text-[1.14em] text-[var(--accent)]">
                de todos lados.
              </span>
            </h2>
            <p className="mt-1.5 text-base text-[var(--muted)]">
              Tocá un botón para girar el auto, verlo por dentro o cambiar el color.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Elegir vista del auto"
            className="no-print flex flex-wrap gap-2"
          >
            {[
              { id: 'spin' as const, label: 'Girar auto', icon: <RotateCw className="h-4 w-4" aria-hidden="true" /> },
              { id: 'xray' as const, label: 'Ver por dentro', icon: <ScanLine className="h-4 w-4" aria-hidden="true" /> },
              { id: 'colors' as const, label: 'Ver colores', icon: <Palette className="h-4 w-4" aria-hidden="true" /> },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-sm sm:text-base font-semibold transition-all ${
                    active
                      ? tab.id === 'xray'
                        ? 'border-[#111319] bg-[#111319] text-[#29d3c7] shadow-sm'
                        : 'border-[var(--invert-bg)] bg-[var(--invert-bg)] text-[var(--invert-fg)] shadow-sm'
                      : 'border-[var(--line-strong)] bg-[var(--bg-raised)] text-[var(--ink-strong)] hover:bg-[var(--bg-sunken)]'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Showroom Container */}
        <div
          className={`overflow-hidden rounded-3xl border shadow-[var(--card-shadow)] transition-colors duration-200 ${
            isXRay
              ? 'border-white/15 bg-[#111319] text-white'
              : 'border-[var(--line)] bg-[var(--bg-raised)] text-[var(--ink)]'
          }`}
        >
          {/* TAB 1: GIRAR AUTO (360°) */}
          {activeTab === 'spin' && (
            <div>
              <div
                role="application"
                aria-label="Visor 360 grados del JMEV EV2. Tocá las flechas para girar el auto."
                tabIndex={0}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className={`relative aspect-[16/9] max-h-[540px] w-full select-none overflow-hidden bg-white touch-pan-y ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              >
                <canvas
                  ref={canvasRef}
                  width={1280}
                  height={854}
                  className="h-full w-full object-contain pointer-events-none"
                />

                {/* Top clean corner size pill */}
                <div className="pointer-events-none absolute inset-x-4 top-4 hidden sm:flex items-center justify-between">
                  <span className="rounded-full border border-black/15 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#111319] shadow-sm">
                    3500 × 1646 × 1456 mm
                  </span>
                  <span className="rounded-full border border-black/15 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#00827d] shadow-sm">
                    Peso en vacío: 890 kg
                  </span>
                </div>

                {/* Big 48x48px arrows easy to tap */}
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => stepFrame(-1)}
                  aria-label="Girar hacia la izquierda"
                  className="no-print absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-black/20 bg-white/95 text-[#111319] shadow-md transition-colors hover:bg-[#111319] hover:text-white"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => stepFrame(1)}
                  aria-label="Girar hacia la derecha"
                  className="no-print absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-black/20 bg-white/95 text-[#111319] shadow-md transition-colors hover:bg-[#111319] hover:text-white"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              {/* Simple bottom controls */}
              <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--bg)] px-4 sm:px-6 py-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  {SPIN_PRESETS.map((preset) => {
                    const isNear = Math.abs(activeFrame - preset.frameIndex) <= 1;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setIsAutoSpin(false);
                          setActiveFrame(preset.frameIndex);
                        }}
                        className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                          isNear
                            ? 'bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                            : 'border border-[var(--line-strong)] bg-[var(--bg-raised)] text-[var(--ink-strong)] hover:bg-[var(--bg-sunken)]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setIsAutoSpin((v) => !v)}
                  aria-pressed={isAutoSpin}
                  className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    isAutoSpin
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                      : 'border-[var(--line-strong)] bg-[var(--bg-raised)] text-[var(--ink-strong)] hover:bg-[var(--bg-sunken)]'
                  }`}
                >
                  {isAutoSpin ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{isAutoSpin ? 'Detener giro' : 'Girar solo'}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: VER POR DENTRO (RAYOS-X) */}
          {activeTab === 'xray' && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 flex flex-col border-b lg:border-b-0 lg:border-r border-white/12">
                {/* 3 Big Clear Layer Buttons */}
                <div className="flex flex-wrap items-center gap-2 border-b border-white/12 px-4 sm:px-5 py-3.5" role="tablist" aria-label="Partes internas del auto">
                  {XRAY_LAYERS.map((layer) => {
                    const active = layer.id === activeLayerId;
                    return (
                      <button
                        key={layer.id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => handleSelectLayer(layer.id)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                          active
                            ? 'bg-[#29d3c7] text-[#060708]'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {LAYER_ICONS[layer.id]}
                        <span>{layer.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Big Photo Stage */}
                <div className="relative aspect-[16/10] max-h-[500px] w-full overflow-hidden bg-white">
                  <img
                    src={activeLayer.baseFrameSrc}
                    alt={`Exterior JMEV EV2 — ${activeLayer.tabLabel}`}
                    className="absolute inset-0 h-full w-full object-contain select-none"
                    draggable={false}
                  />
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - revealPercent}% 0 0)` }}
                  >
                    <img
                      src={activeLayer.cutawaySrc}
                      alt={`Vista interna ${activeLayer.tabLabel} del JMEV EV2`}
                      className="h-full w-full object-contain select-none"
                      draggable={false}
                    />
                  </div>

                  {revealPercent > 0 && revealPercent < 100 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 z-10 w-[3px] bg-[#00b8b0]"
                      style={{
                        left: `${revealPercent}%`,
                        boxShadow: '0 0 16px 2px rgba(41, 211, 199, 0.75)',
                      }}
                    />
                  )}

                  {layerPins.map((pin) => {
                    const isSelected = activePin?.id === pin.id;
                    const colors = PIN_ACCENTS[pin.accent];
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => {
                          setSelectedPinId(pin.id);
                          if (revealPercent === 0) setRevealPercent(100);
                        }}
                        aria-label={`Ver ${pin.title}`}
                        aria-pressed={isSelected}
                        style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                        className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2"
                      >
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform duration-150 group-hover:scale-110"
                          style={{
                            backgroundColor: isSelected ? colors.bg : '#111319',
                            borderColor: isSelected ? '#111319' : colors.bg,
                            boxShadow: isSelected
                              ? `0 0 0 6px ${colors.ring}`
                              : '0 0 0 3px rgba(17,19,25,0.45)',
                          }}
                        >
                          <span
                            className="hud-value text-xs font-bold"
                            style={{ color: isSelected ? '#060708' : '#ffffff' }}
                          >
                            {pin.code}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Big Easy Slider + 3 Obvious Preset Buttons */}
                <div className="no-print select-none flex flex-wrap items-center justify-between gap-3 border-t border-white/12 px-4 sm:px-5 py-3.5">
                  <div className="flex flex-1 min-w-[200px] items-center gap-3">
                    <span className="text-xs font-semibold text-white/75 whitespace-nowrap shrink-0">
                      Por fuera
                    </span>
                    <label htmlFor="xray-senior-range" className="sr-only">
                      Deslizar entre vista por fuera y por dentro
                    </label>
                    <input
                      id="xray-senior-range"
                      type="range"
                      min={0}
                      max={100}
                      value={revealPercent}
                      onChange={(e) => setRevealPercent(Number(e.target.value))}
                      className="xray-slider w-full"
                    />
                    <span className="text-xs font-semibold text-[#29d3c7] whitespace-nowrap shrink-0">
                      Por dentro
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[
                      { val: 0, label: 'Por fuera' },
                      { val: 50, label: 'Mitad' },
                      { val: 100, label: 'Por dentro' },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setRevealPercent(opt.val)}
                        className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          revealPercent === opt.val
                            ? 'bg-[#29d3c7] text-[#060708]'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Readable Details Column */}
              <div className="lg:col-span-4 flex flex-col justify-center p-5 sm:p-6">
                <h3 className="font-display-title text-xl text-white leading-snug">
                  {activeLayer.headline}
                </h3>
                <p className="mt-1.5 text-sm text-white/75">
                  Tocá cada número para leer el dato oficial:
                </p>

                <div className="mt-4 space-y-2.5">
                  {layerPins.map((pin) => {
                    const isSelected = activePin?.id === pin.id;
                    const colors = PIN_ACCENTS[pin.accent];
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => {
                          setSelectedPinId(pin.id);
                          if (revealPercent === 0) setRevealPercent(100);
                        }}
                        className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                          isSelected
                            ? 'border-white/40 bg-white/10'
                            : 'border-white/15 bg-white/[0.03] hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-[#060708]"
                            style={{ backgroundColor: colors.bg }}
                          >
                            {pin.code}
                          </span>
                          <span className="text-sm sm:text-base font-semibold text-white">
                            {pin.title}
                          </span>
                        </div>
                        <div
                          className="mt-1.5 pl-8 text-xs sm:text-sm font-semibold"
                          style={{ color: colors.text }}
                        >
                          {pin.specBadge}
                        </div>
                        {isSelected && (
                          <p className="mt-2 pl-8 text-sm leading-relaxed text-white/85">
                            {pin.description}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VER COLORES */}
          {activeTab === 'colors' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-8 bg-white p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[var(--line)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                  {OFFICIAL_COLORS.map((color) => (
                    <img
                      key={color.id}
                      src={color.imageSrc}
                      alt={`JMEV EV2 en color ${color.name}`}
                      className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                        color.id === selectedColor.id
                          ? 'opacity-100 z-10'
                          : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between p-5 sm:p-7">
                <div>
                  <h3 className="font-display-title text-2xl text-[var(--ink-strong)]">
                    Colores de la ficha
                  </h3>
                  <p className="mt-1.5 text-base text-[var(--muted)]">
                    Tocá un color para verlo en grande.
                  </p>

                  <div
                    role="radiogroup"
                    aria-label="Selector de color"
                    className="mt-5 space-y-2.5"
                  >
                    {OFFICIAL_COLORS.map((color) => {
                      const active = color.id === selectedColor.id;
                      return (
                        <button
                          key={color.id}
                          role="radio"
                          aria-checked={active}
                          type="button"
                          onClick={() => onSelectColor(color)}
                          className={`flex min-h-[56px] w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 transition-all ${
                            active
                              ? 'border-[var(--invert-bg)] bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                              : 'border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink-strong)] hover:bg-[var(--bg-sunken)]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-black/25"
                              style={{ backgroundColor: color.swatchHex }}
                            >
                              {active && (
                                <Check
                                  className="h-4 w-4"
                                  style={{ color: color.id === 'negro' ? '#ffffff' : '#0b0d12' }}
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <span className="text-base font-semibold">{color.name}</span>
                          </div>
                          <span className={`text-xs font-semibold ${active ? 'text-[#29d3c7]' : 'text-[var(--muted)]'}`}>
                            {active ? 'Seleccionado' : 'Ver'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--line)] pt-4">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-sm font-medium text-[var(--muted)]">Precio vigente hoy</span>
                    <span className="font-display-wide text-2xl text-[var(--ink-strong)] hud-value">
                      {COMMERCIAL_CONFIG.priceFormatted}
                    </span>
                  </div>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#15803d] px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Consultar con {COMMERCIAL_CONFIG.advisorName} ({COMMERCIAL_CONFIG.whatsappDisplay})
                    </span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
