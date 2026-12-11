export type SpecCategoryId = 'principales' | 'motor' | 'seguridad' | 'equipamiento';

export interface OfficialSpecItem {
  id: string;
  category: SpecCategoryId;
  label: string;
  value: string;
  included?: boolean;
  highlight?: boolean;
}

export interface SpecCategoryMeta {
  id: SpecCategoryId;
  code: string;
  title: string;
}

export type XRayLayerId = 'powertrain' | 'safety' | 'rear-tech';

export interface XRayPin {
  id: string;
  layer: XRayLayerId;
  code: string;
  xPercent: number;
  yPercent: number;
  title: string;
  specBadge: string;
  description: string;
  accent: 'turquoise' | 'cobalt' | 'amber';
}

export interface XRayLayerConfig {
  id: XRayLayerId;
  tabLabel: string;
  headline: string;
  cutawaySrc: string;
  baseFrameSrc: string;
}

export interface OfficialColorOption {
  id: 'celeste' | 'negro' | 'blanco';
  name: string;
  swatchHex: string;
  imageSrc: string;
}

export interface CabinGalleryItem {
  id: string;
  code: string;
  tag: string;
  title: string;
  src: string;
  accentHex: string;
  specRef: string;
}

export interface NavSectionItem {
  id: string;
  label: string;
  shortLabel: string;
}

export const COMMERCIAL_CONFIG = {
  brandName: 'JMEV',
  modelCode: 'EV2',
  priceFormatted: 'USD 13.990',
  priceNote: 'Precio vigente al día de hoy, sujeto a variación sin previo aviso.',
  legalDisclaimer:
    'Página de carácter estrictamente informativo. No constituye contrato ni oferta vinculante.',
  vehicleWarranty: '3 años o 100.000 km',
  batteryWarranty: '8 años o 120.000 km',
  spinFrameCount: 26,
  advisorName: 'Bautista',
  whatsappDisplay: '092 448 446',
  whatsappNumber: '59892448446',
  whatsappBaseMessage:
    'Hola Bautista, vi la ficha técnica del JMEV EV2 (USD 13.990) y quiero consultar.',
};

export const NAV_SECTIONS: NavSectionItem[] = [
  { id: 'hero', label: 'Inicio', shortLabel: 'Inicio' },
  { id: 'explorar', label: 'Fotos 360° y Rayos-X', shortLabel: '360° y Rayos-X' },
  { id: 'cabina', label: 'Fotos del interior', shortLabel: 'Interior' },
  { id: 'ficha', label: 'Ficha Técnica', shortLabel: 'Ficha' },
];

export const HERO_METRICS = [
  {
    code: 'AUTONOMÍA (CLTC)',
    value: 200,
    suffix: ' km',
    decimals: 0,
    sub: 'Batería de Litio · 15,86 kWh',
  },
  {
    code: 'POTENCIA MÁXIMA',
    value: 40,
    suffix: ' hp',
    decimals: 0,
    sub: '30 kW · Síncrono de imanes permanentes',
  },
  {
    code: 'TORQUE MÁXIMO',
    value: 85,
    suffix: ' N.m',
    decimals: 0,
    sub: 'Velocidad máxima: 100 km/h',
  },
  {
    code: 'CARGADOR',
    value: 15.86,
    suffix: ' kWh',
    decimals: 2,
    sub: 'Carga AC + DC · Conector CCS2',
  },
];

export const SPIN_PRESETS = [
  { label: 'Frente', frameIndex: 0 },
  { label: 'Costado', frameIndex: 3 },
  { label: 'Atrás', frameIndex: 6 },
  { label: 'Otro costado', frameIndex: 16 },
];

export const XRAY_LAYERS: XRayLayerConfig[] = [
  {
    id: 'powertrain',
    tabLabel: 'Motor y Batería',
    headline: 'Motor eléctrico, batería de litio y cargador CCS2',
    cutawaySrc: './studio/cutaway_powertrain.webp',
    baseFrameSrc: './studio/frame_0020.webp',
  },
  {
    id: 'safety',
    tabLabel: 'Seguridad',
    headline: 'Airbags, frenos ABS + EBD e ISOFIX',
    cutawaySrc: './studio/cutaway_safety.webp',
    baseFrameSrc: './studio/frame_0001.webp',
  },
  {
    id: 'rear-tech',
    tabLabel: 'Pantalla 9" y Reversa',
    headline: 'Pantalla central de 9 pulgadas, cámara y sensor',
    cutawaySrc: './studio/cutaway_rear.webp',
    baseFrameSrc: './studio/frame_0007.webp',
  },
];

export const XRAY_PINS: XRayPin[] = [
  // Motor y Batería (estrictamente datos de la ficha)
  {
    id: 'rx-motor',
    layer: 'powertrain',
    code: '1',
    xPercent: 64.5,
    yPercent: 52.5,
    title: 'Motor síncrono de imanes permanentes',
    specBadge: '30 kW / 40 hp · 85 N.m',
    description: 'Potencia máxima de 30 kW (40 hp), torque de 85 N.m y velocidad máxima de 100 km/h.',
    accent: 'amber',
  },
  {
    id: 'rx-ccs2',
    layer: 'powertrain',
    code: '2',
    xPercent: 74.2,
    yPercent: 54.0,
    title: 'Cargador CCS2 (Carga AC + DC)',
    specBadge: 'AC + DC · CCS2',
    description: 'Compatible con carga AC + DC mediante cargador estándar CCS2.',
    accent: 'cobalt',
  },
  {
    id: 'rx-battery',
    layer: 'powertrain',
    code: '3',
    xPercent: 44.0,
    yPercent: 54.8,
    title: 'Batería de Litio con optimización térmica',
    specBadge: '15,86 kWh · 200 km CLTC',
    description: 'Capacidad de 15,86 kWh con optimización de temperatura. Garantía: 8 años o 120.000 km.',
    accent: 'turquoise',
  },
  // Seguridad (estrictamente datos de la ficha)
  {
    id: 'rx-airbags',
    layer: 'safety',
    code: '1',
    xPercent: 51.0,
    yPercent: 37.0,
    title: 'Airbag conductor y pasajeros',
    specBadge: 'De serie + Columna plegable',
    description: 'Airbag principal del conductor, airbag de pasajeros y apagado automático en colisión.',
    accent: 'amber',
  },
  {
    id: 'rx-abs',
    layer: 'safety',
    code: '2',
    xPercent: 39.2,
    yPercent: 61.5,
    title: 'Frenos ABS + EBD + Asistencia en pendientes',
    specBadge: 'Disco del. / Tambor tras.',
    description: 'ABS + EBD, HSA, monitoreo de presión de neumáticos y alerta sonora para peatones (VSP).',
    accent: 'cobalt',
  },
  {
    id: 'rx-isofix',
    layer: 'safety',
    code: '3',
    xPercent: 65.5,
    yPercent: 45.8,
    title: 'Anclaje ISOFIX y seguro para niños',
    specBadge: 'Puertas traseras',
    description: 'Anclaje ISOFIX para sillas infantiles y seguro para niños en puerta trasera.',
    accent: 'turquoise',
  },
  // Pantalla 9" y Reversa (estrictamente datos de la ficha)
  {
    id: 'rx-screen',
    layer: 'rear-tech',
    code: '1',
    xPercent: 47.4,
    yPercent: 35.4,
    title: 'Pantalla de control central de 9 pulgadas',
    specBadge: '9" · 2 USB · 2 Parlantes',
    description: 'Pantalla central de 9 pulgadas acompañada de 2 puertos USB y 2 parlantes.',
    accent: 'turquoise',
  },
  {
    id: 'rx-sensors',
    layer: 'rear-tech',
    code: '2',
    xPercent: 77.8,
    yPercent: 51.5,
    title: 'Cámara y sensor de reversa',
    specBadge: 'Luz de freno alta LED',
    description: 'Cámara y sensor de reversa incluidos de serie junto con luz de freno alta LED.',
    accent: 'cobalt',
  },
  {
    id: 'rx-dimensions',
    layer: 'rear-tech',
    code: '3',
    xPercent: 68.5,
    yPercent: 41.2,
    title: 'Dimensiones y dirección eléctrica (EPS)',
    specBadge: '3500 × 1646 × 1456 mm',
    description: 'Distancia entre ejes de 2340 mm, peso en vacío de 890 kg y dirección asistida eléctrica.',
    accent: 'amber',
  },
];

export const OFFICIAL_COLORS: OfficialColorOption[] = [
  {
    id: 'celeste',
    name: 'Celeste',
    swatchHex: '#73C2D6',
    imageSrc: './colors/ev2-celeste.webp',
  },
  {
    id: 'negro',
    name: 'Negro',
    swatchHex: '#1A1C21',
    imageSrc: './colors/ev2-negro.webp',
  },
  {
    id: 'blanco',
    name: 'Blanco',
    swatchHex: '#F4F5F7',
    imageSrc: './colors/ev2-blanco.webp',
  },
];

export const CABIN_GALLERY: CabinGalleryItem[] = [
  {
    id: 'cabina-panoramica',
    code: '01',
    tag: 'Interior',
    title: 'Vista general de la cabina',
    src: './gallery/detail_00.webp',
    accentHex: '#00827d',
    specRef: 'Pantalla 9" · EPS · Doble Airbag',
  },
  {
    id: 'pantalla-central',
    code: '02',
    tag: 'Pantalla 9"',
    title: 'Pantalla de control central de 9 pulgadas',
    src: './gallery/detail_03.webp',
    accentHex: '#1d4ed8',
    specRef: '2 puertos USB · 2 parlantes',
  },
  {
    id: 'cluster-digital',
    code: '03',
    tag: 'Tablero',
    title: 'Tablero de instrumentos',
    src: './gallery/detail_02.webp',
    accentHex: '#00827d',
    specRef: 'Autonomía 200 km (CLTC)',
  },
  {
    id: 'selector-rotativo',
    code: '04',
    tag: 'Consola',
    title: 'Consola central',
    src: './gallery/detail_04.webp',
    accentHex: '#b45309',
    specRef: 'Motor 30 kW / 40 hp · 85 N.m',
  },
  {
    id: 'volante-eps',
    code: '05',
    tag: 'Dirección',
    title: 'Volante con dirección asistida eléctrica (EPS)',
    src: './gallery/detail_01.webp',
    accentHex: '#1d4ed8',
    specRef: 'Airbag conductor · Columna plegable',
  },
  {
    id: 'comandos-puertas',
    code: '06',
    tag: 'Puertas',
    title: 'Comandos en puerta',
    src: './gallery/detail_05.webp',
    accentHex: '#00827d',
    specRef: 'Seguro para niños en puerta trasera',
  },
  {
    id: 'sensores-traseros',
    code: '07',
    tag: 'Reversa',
    title: 'Cámara y sensor de reversa',
    src: './gallery/detail_06.webp',
    accentHex: '#1d4ed8',
    specRef: 'Cámara y sensor de reversa',
  },
];

export const SPEC_CATEGORIES: SpecCategoryMeta[] = [
  {
    id: 'principales',
    code: '01',
    title: 'Características Principales',
  },
  {
    id: 'motor',
    code: '02',
    title: 'Motor',
  },
  {
    id: 'seguridad',
    code: '03',
    title: 'Seguridad',
  },
  {
    id: 'equipamiento',
    code: '04',
    title: 'Equipamiento',
  },
];

export const OFFICIAL_SPECS: OfficialSpecItem[] = [
  // CARACTERÍSTICAS PRINCIPALES (7)
  {
    id: 'dim',
    category: 'principales',
    label: 'Dimensiones -largo × ancho × alto- (mm)',
    value: '3500 × 1646 × 1456',
    highlight: true,
  },
  {
    id: 'wheelbase',
    category: 'principales',
    label: 'Distancia entre ejes (mm)',
    value: '2340',
  },
  {
    id: 'weight',
    category: 'principales',
    label: 'Peso en vacío (kg)',
    value: '890',
  },
  {
    id: 'topspeed',
    category: 'principales',
    label: 'Velocidad máxima (km/h)',
    value: '100',
    highlight: true,
  },
  {
    id: 'tires',
    category: 'principales',
    label: 'Neumáticos',
    value: '165/65 R14',
  },
  {
    id: 'susp-front',
    category: 'principales',
    label: 'Suspensión delantera',
    value: 'Independiente McPherson',
  },
  {
    id: 'susp-rear',
    category: 'principales',
    label: 'Suspensión trasera',
    value: 'Semi-independiente c/barra de torsión',
  },

  // MOTOR (9)
  {
    id: 'motor-type',
    category: 'motor',
    label: 'Tipo de motor',
    value: 'Síncrono de imanes permanentes',
    highlight: true,
  },
  {
    id: 'power',
    category: 'motor',
    label: 'Potencia máxima (kW)',
    value: '30 kW / 40 hp',
    highlight: true,
  },
  {
    id: 'torque',
    category: 'motor',
    label: 'Torque máximo (N.m)',
    value: '85',
    highlight: true,
  },
  {
    id: 'battery-type',
    category: 'motor',
    label: 'Tipo de batería',
    value: 'Litio',
  },
  {
    id: 'battery-cap',
    category: 'motor',
    label: 'Capacidad de batería',
    value: '15,86 kWh',
    highlight: true,
  },
  {
    id: 'battery-thermal',
    category: 'motor',
    label: 'Optimización temperatura batería',
    value: 'Incluido',
    included: true,
  },
  {
    id: 'charge-acdc',
    category: 'motor',
    label: 'Carga AC + DC',
    value: 'Incluido',
    included: true,
    highlight: true,
  },
  {
    id: 'charger-port',
    category: 'motor',
    label: 'Cargador',
    value: 'CCS2',
    highlight: true,
  },
  {
    id: 'range',
    category: 'motor',
    label: 'Autonomía (CLTC)',
    value: '200 km',
    highlight: true,
  },

  // SEGURIDAD (9)
  {
    id: 'isofix',
    category: 'seguridad',
    label: 'Anclaje ISOFIX',
    value: 'Incluido',
    included: true,
  },
  {
    id: 'child-lock',
    category: 'seguridad',
    label: 'Seguro para niños en puerta trasera',
    value: 'Incluido',
    included: true,
  },
  {
    id: 'crash-cutoff',
    category: 'seguridad',
    label: 'Apagado automático en colisión',
    value: 'Incluido',
    included: true,
    highlight: true,
  },
  {
    id: 'airbag-driver',
    category: 'seguridad',
    label: 'Airbag principal del conductor',
    value: 'Incluido',
    included: true,
    highlight: true,
  },
  {
    id: 'airbag-pass',
    category: 'seguridad',
    label: 'Airbag de pasajeros',
    value: 'Incluido',
    included: true,
    highlight: true,
  },
  {
    id: 'tpms',
    category: 'seguridad',
    label: 'Monitoreo de la presión de neumáticos',
    value: 'Incluido',
    included: true,
  },
  {
    id: 'brakes',
    category: 'seguridad',
    label: 'Freno de disco delantero, de tambor trasero',
    value: 'Incluido',
    included: true,
  },
  {
    id: 'abs-ebd',
    category: 'seguridad',
    label: 'ABS + EBD',
    value: 'Incluido',
    included: true,
    highlight: true,
  },
  {
    id: 'vsp',
    category: 'seguridad',
    label: 'Alerta sonora para peatones (VSP)',
    value: 'Incluido',
    included: true,
  },

  // EQUIPAMIENTO (10)
  {
    id: 'headlights',
    category: 'equipamiento',
    label: 'Faros halógenos delanteros',
    value: 'Incluido',
    included: true,
  },
  {
    id: 'led-brake',
    category: 'equipamiento',
    label: 'Luz de freno alta LED',
    value: 'Incluido',
    included: true,
  },
  {
    id: 'eps',
    category: 'equipamiento',
    label: 'Dirección asistida eléctrica (EPS)',
    value: 'Incluido',
    included: true,
    highlight: true,
  },
  {
    id: 'hsa',
    category: 'equipamiento',
    label: 'Sistema de asistencia en pendientes (HSA)',
    value: 'Incluido',
    included: true,
    highlight: true,
  },
  {
    id: 'collapsible-col',
    category: 'equipamiento',
    label: 'Columna de dirección plegable',
    value: 'Incluido',
    included: true,
  },
  {
    id: 'rear-cam',
    category: 'equipamiento',
    label: 'Cámara y sensor de reversa',
    value: 'Incluido',
    included: true,
    highlight: true,
  },
  {
    id: 'screen-9',
    category: 'equipamiento',
    label: 'Pantalla de control central de 9 pulgadas',
    value: 'Incluido',
    included: true,
    highlight: true,
  },
  {
    id: 'usb',
    category: 'equipamiento',
    label: 'Puerto USB',
    value: '2',
  },
  {
    id: 'speakers',
    category: 'equipamiento',
    label: 'Parlantes',
    value: '2',
  },
  {
    id: 'puncture-kit',
    category: 'equipamiento',
    label: 'Kit anti pinchazos',
    value: 'Incluido',
    included: true,
  },
];
