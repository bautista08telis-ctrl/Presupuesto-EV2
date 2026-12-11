import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  MoveHorizontal,
  Palette,
  Pause,
  Play,
  Radar,
  RotateCw,
  Ruler,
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
  powertrain: <Cpu className="h-3.5 w-3.5" aria-hidden="true" />,
  safety: <Shield className="h-3.5 w-3.5" aria-hidden="true" />,
  'rear-tech': <Radar className="h-3.5 w-3.5" aria-hidden="true" />,
};

const PIN_ACCENTS: Record<XRayPin['accent'], { bg: string; ring: string; text: string }> = {
  turquoise: { bg: '#29d3c7', ring: 'rgba(41, 211, 199, 0.35)', text: '#29d3c7' },
  cobalt: { bg: '#5b9dff', ring: 'rgba(91, 157, 255, 0.35)', text: '#5b9dff' },
  amber: { bg: '#f59e0b', ring: 'rgba(245, 158, 11, 0.35)', text: '#f59e0b' },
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
  const [loadedCount, setLoadedCount] = useState(0);
  const [isAutoSpin, setIsAutoSpin] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showDimensions, setShowDimensions] = useState(true);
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

  // Preload 26 studio frames once
  useEffect(() => {
    let mounted = true;
    let count = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameSrc(i);
      img.onload = () => {
        if (!mounted) return;
        imagesRef.current[i] = img;
        count += 1;
        setLoadedCount(count);
        if (i === frameRef.current || count === 1) {
          drawFrame(frameRef.current);
        }
      };
    }
    return () => {
      mounted = false;
    };
  }, [drawFrame]);

  // Redraw when returning to 360 tab or changing frame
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
    }, 115);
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

  const azimuthDeg = Math.round((activeFrame / TOTAL_FRAMES) * 360);
  const progressPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);
  const isXRay = activeTab === 'xray';

  return (
    <section id="explorar" className="py-8 sm:py-11">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        {/* Compact friendly section heading + unified mode switcher */}
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)]">
              Showroom Interactivo 3D
            </span>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.06] text-[var(--ink-strong)]">
              <span className="font-display-wide">Conocelo</span>{' '}
              <span className="font-editorial-italic text-[1.14em] text-[var(--accent)]">
                por fuera y por dentro.
              </span>
            </h2>
          </div>

          {/* 3 Flagship Mode Pills */}
          <div
            role="tablist"
            aria-label="Modos de exploración 3D"
            className="no-print inline-flex self-start md:self-end rounded-full border border-[var(--line)] bg-[var(--bg-raised)] p-1 shadow-sm"
          >
            {[
              { id: 'spin' as const, label: 'Giro 360°', icon: <RotateCw className="h-3.5 w-3.5" aria-hidden="true" /> },
              { id: 'xray' as const, label: 'Rayos-X', icon: <ScanLine className="h-3.5 w-3.5" aria-hidden="true" /> },
              { id: 'colors' as const, label: '3 Colores', icon: <Palette className="h-3.5 w-3.5" aria-hidden="true" /> },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 ${
                    active
                      ? tab.id === 'xray'
                        ? 'bg-[#12141a] text-[#29d3c7] shadow-sm'
                        : 'bg-[var(--invert-bg)] text-[var(--invert-fg)] shadow-sm'
                      : 'text-[var(--muted)] hover:text-[var(--ink-strong)]'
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
              ? 'border-white/12 bg-[#12141a] text-white'
              : 'border-[var(--line)] bg-[var(--bg-raised)] text-[var(--ink)]'
          }`}
        >
          {/* TAB 1: GIRO 360° */}
          {activeTab === 'spin' && (
            <div>
              {/* Top slim bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 sm:px-6 py-3">
                <div className="flex items-center gap-2.5 text-xs text-[var(--muted)]">
                  <MoveHorizontal className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>
                    {progressPercent < 100
                      ? `Cargando vista 360° (${progressPercent}%)...`
                      : 'Arrastrá el auto o usá las flechas para girarlo'}
                  </span>
                  <span className="hidden sm:inline-block rounded-full bg-[var(--bg)] px-2.5 py-0.5 hud-value text-[10px] text-[var(--ink)]">
                    {String(azimuthDeg).padStart(3, '0')}°
                  </span>
                </div>

                <div className="no-print flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowDimensions((v) => !v)}
                    aria-pressed={showDimensions}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                      showDimensions
                        ? 'border-[var(--invert-bg)] bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink-strong)]'
                    }`}
                  >
                    <Ruler className="h-3 w-3" aria-hidden="true" />
                    <span>Medidas</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsAutoSpin((v) => !v)}
                    aria-pressed={isAutoSpin}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                      isAutoSpin
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[#060708]'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink-strong)]'
                    }`}
                  >
                    {isAutoSpin ? (
                      <Pause className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Play className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>{isAutoSpin ? 'Pausar' : 'Auto-giro'}</span>
                  </button>
                </div>
              </div>

              {/* Seamless White Studio Canvas */}
              <div
                role="application"
                aria-label="Visor 360 grados del JMEV EV2. Usá las flechas izquierda o derecha para rotar."
                tabIndex={0}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className={`relative aspect-[16/9] max-h-[500px] w-full select-none overflow-hidden bg-white touch-pan-y ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              >
                <canvas
                  ref={canvasRef}
                  width={1280}
                  height={854}
                  className="h-full w-full object-contain pointer-events-none"
                />

                {showDimensions && (
                  <div className="pointer-events-none absolute inset-x-4 top-3.5 hidden sm:flex items-center justify-between gap-2">
                    <span className="rounded-full border border-black/10 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#14161b] shadow-sm">
                      Alto: 1.456 mm
                    </span>
                    <span className="rounded-full border border-black/10 bg-white/95 px-3.5 py-1 text-[11px] font-semibold text-[#008c87] shadow-sm">
                      Largo 3.500 mm · Entre ejes 2.340 mm
                    </span>
                    <span className="rounded-full border border-black/10 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#14161b] shadow-sm">
                      1.646 mm · 890 kg
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => stepFrame(-1)}
                  aria-label="Rotar a la izquierda"
                  className="no-print absolute left-3 sm:left-4 bottom-3.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white/95 text-[#12141a] shadow-sm transition-colors hover:bg-[#12141a] hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => stepFrame(1)}
                  aria-label="Rotar a la derecha"
                  className="no-print absolute right-3 sm:right-4 bottom-3.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white/95 text-[#12141a] shadow-sm transition-colors hover:bg-[#12141a] hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Compact angle presets + scrub */}
              <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--bg)]/60 px-4 sm:px-6 py-3">
                <div className="flex flex-wrap items-center gap-1.5">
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
                        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                          isNear
                            ? 'bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                            : 'border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--muted)] hover:text-[var(--ink-strong)]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5 min-w-[160px] flex-1 sm:flex-initial sm:w-48">
                  <label htmlFor="spin-range-compact" className="sr-only">
                    Ángulo de giro 360 grados
                  </label>
                  <input
                    id="spin-range-compact"
                    type="range"
                    min={0}
                    max={TOTAL_FRAMES - 1}
                    value={activeFrame}
                    onChange={(e) => {
                      setIsAutoSpin(false);
                      setActiveFrame(Number(e.target.value));
                    }}
                    className="w-full accent-[#009c96] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INSPECTOR RAYOS-X (Obsidian Contrast Inside Card) */}
          {activeTab === 'xray' && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 8-col X-Ray Scanner */}
              <div className="lg:col-span-8 flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
                {/* Layer pill selector */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 sm:px-5 py-3">
                  <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Sistemas en Rayos-X">
                    {XRAY_LAYERS.map((layer) => {
                      const active = layer.id === activeLayerId;
                      return (
                        <button
                          key={layer.id}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => handleSelectLayer(layer.id)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#29d3c7] text-[#060708]'
                              : 'bg-white/[0.06] text-white/75 hover:bg-white/12 hover:text-white'
                          }`}
                        >
                          {LAYER_ICONS[layer.id]}
                          <span>{layer.tabLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                  <span className="hud-value text-[11px] text-[#29d3c7]">
                    Escáner {revealPercent}%
                  </span>
                </div>

                {/* Aligned X-Ray image stage */}
                <div className="relative aspect-[16/10] max-h-[480px] w-full overflow-hidden bg-white">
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
                      alt={`Rayos-X ${activeLayer.tabLabel} del JMEV EV2`}
                      className="h-full w-full object-contain select-none"
                      draggable={false}
                    />
                  </div>

                  {revealPercent > 0 && revealPercent < 100 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] bg-[#00b8b0]"
                      style={{
                        left: `${revealPercent}%`,
                        boxShadow: '0 0 16px 2px rgba(41, 211, 199, 0.75)',
                      }}
                    >
                      <div className="absolute top-3 -translate-x-1/2 rounded-full bg-[#12141a] px-2.5 py-0.5 text-[10px] font-semibold text-[#29d3c7] border border-[#29d3c7]/50 whitespace-nowrap">
                        Rayos-X | Exterior
                      </div>
                    </div>
                  )}

                  {layerPins.map((pin, idx) => {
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
                        aria-label={`Ver detalle: ${pin.title}`}
                        aria-pressed={isSelected}
                        style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                        className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2"
                      >
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-full border-2 transition-transform duration-150 group-hover:scale-110"
                          style={{
                            backgroundColor: isSelected ? colors.bg : '#12141a',
                            borderColor: isSelected ? '#12141a' : colors.bg,
                            boxShadow: isSelected
                              ? `0 0 0 6px ${colors.ring}`
                              : '0 0 0 3px rgba(18,20,26,0.35)',
                          }}
                        >
                          <span
                            className="hud-value text-[10px] font-bold"
                            style={{ color: isSelected ? '#060708' : '#ffffff' }}
                          >
                            {idx + 1}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Friendly Scanner Bar */}
                <div className="no-print select-none flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 sm:px-5 py-3">
                  <div className="flex items-center gap-2 shrink-0 text-xs font-medium text-white/75">
                    <Layers className="h-4 w-4 text-[#29d3c7]" aria-hidden="true" />
                    <span className="whitespace-nowrap">Deslizá para abrir</span>
                  </div>

                  <div className="flex flex-1 min-w-[180px] items-center gap-3">
                    <span className="text-[11px] text-white/50 whitespace-nowrap shrink-0">Exterior</span>
                    <label htmlFor="xray-compact-range" className="sr-only">
                      Nivel de escáner Rayos-X
                    </label>
                    <input
                      id="xray-compact-range"
                      type="range"
                      min={0}
                      max={100}
                      value={revealPercent}
                      onChange={(e) => setRevealPercent(Number(e.target.value))}
                      className="xray-slider w-full"
                    />
                    <span className="text-[11px] font-semibold text-[#29d3c7] whitespace-nowrap shrink-0">
                      Rayos-X
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {[0, 50, 100].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setRevealPercent(val)}
                        className={`cursor-pointer rounded-full px-2.5 py-1 hud-value text-[10px] font-semibold transition-colors ${
                          revealPercent === val
                            ? 'bg-[#29d3c7] text-[#060708]'
                            : 'bg-white/[0.07] text-white/70 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        {val}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 4-col Friendly Inspector */}
              <div className="lg:col-span-4 flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <span className="inline-flex rounded-full bg-[#29d3c7]/15 px-2.5 py-1 text-[11px] font-semibold text-[#29d3c7]">
                    {activeLayer.tabLabel}
                  </span>
                  <h3 className="mt-2.5 font-display-title text-lg sm:text-xl text-white leading-snug">
                    {activeLayer.headline}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/65 leading-relaxed">
                    {activeLayer.summary}
                  </p>

                  <div className="mt-4 space-y-2">
                    {layerPins.map((pin, idx) => {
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
                          className={`w-full cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                            isSelected
                              ? 'border-white/30 bg-white/[0.08]'
                              : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                              <span
                                className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-[#060708]"
                                style={{ backgroundColor: colors.bg }}
                              >
                                {idx + 1}
                              </span>
                              {pin.title}
                            </span>
                          </div>
                          <div
                            className="mt-1 pl-7 text-[11px] font-medium"
                            style={{ color: colors.text }}
                          >
                            {pin.specBadge}
                          </div>
                          {isSelected && (
                            <p className="mt-2 pl-7 text-xs leading-relaxed text-white/70">
                              {pin.description}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 3 COLORES OFICIALES */}
          {activeTab === 'colors' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 bg-white p-4 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--line)]">
                <div className="flex items-center justify-between text-xs text-black/60">
                  <span className="font-semibold text-[#12141a]">{selectedColor.name}</span>
                  <span>{selectedColor.finishType}</span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden my-2 bg-white">
                  {OFFICIAL_COLORS.map((color) => (
                    <img
                      key={color.id}
                      src={color.imageSrc}
                      alt={`JMEV EV2 en color oficial ${color.name}`}
                      className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                        color.id === selectedColor.id
                          ? 'opacity-100 z-10'
                          : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-black/55 border-t border-black/8 pt-2.5">
                  <span>Cabina: {selectedColor.interiorMatch}</span>
                  <span className="font-semibold text-[#008c87]">Llantas 165/65 R14</span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-7">
                <div>
                  <h3 className="font-display-title text-xl text-[var(--ink-strong)]">
                    3 colores oficiales disponibles
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                    {selectedColor.tagline}
                  </p>

                  <div
                    role="radiogroup"
                    aria-label="Selector de color oficial"
                    className="mt-5 space-y-2"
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
                          className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 transition-all ${
                            active
                              ? 'border-[var(--invert-bg)] bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                              : 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--line-strong)]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-black/20"
                              style={{ backgroundColor: color.swatchHex }}
                            >
                              {active && (
                                <Check
                                  className="h-4 w-4"
                                  style={{ color: color.id === 'negro' ? '#ffffff' : '#0e1015' }}
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <div className="text-left">
                              <div className="text-sm font-semibold">{color.name}</div>
                              <div className={`text-[11px] ${active ? 'opacity-70' : 'text-[var(--muted)]'}`}>
                                {color.finishType}
                              </div>
                            </div>
                          </div>
                          <span className={`text-[11px] font-semibold ${active ? 'text-[#29d3c7]' : 'text-[var(--faint)]'}`}>
                            {active ? 'Elegido' : 'Ver'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--line)] pt-4">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-xs font-medium text-[var(--muted)]">Precio oficial</span>
                    <span className="font-display-wide text-xl text-[var(--ink-strong)] hud-value">
                      {COMMERCIAL_CONFIG.priceFormatted}
                    </span>
                  </div>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-xs font-semibold text-[#060708] transition-opacity hover:opacity-90"
                  >
                    <span>Consultar en {selectedColor.name}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
