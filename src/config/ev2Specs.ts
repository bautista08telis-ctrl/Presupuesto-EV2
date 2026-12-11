export type SpecCategoryId = 'principales' | 'motor' | 'seguridad' | 'equipamiento';

export interface OfficialSpecItem {
  id: string;
  category: SpecCategoryId;
  label: string;
  value: string;
  included?: boolean;
  highlight?: boolean;
  detailNote?: string;
}

export interface SpecCategoryMeta {
  id: SpecCategoryId;
  code: string;
  title: string;
  subtitle: string;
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
  code: string;
  tabLabel: string;
  headline: string;
  summary: string;
  cutawaySrc: string;
  baseFrameSrc: string;
  angleLabel: string;
}

export interface OfficialColorOption {
  id: 'celeste' | 'negro' | 'blanco';
  code: string;
  name: string;
  finishType: string;
  swatchHex: string;
  accentHex: string;
  imageSrc: string;
  tagline: string;
  interiorMatch: string;
}

export interface CabinGalleryItem {
  id: string;
  code: string;
  tag: string;
  title: string;
  caption: string;
  src: string;
  accentHex: string;
  specRef: string;
}

export interface NavSectionItem {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
}

export const COMMERCIAL_CONFIG = {
  brandName: 'JMEV',
  modelCode: 'EV2',
  officialSheetTitle: 'JMEV 2',
  backerName: 'SANTA ROSA',
  priceFormatted: 'USD 13.990',
  priceNumeric: 13990,
  vehicleWarranty: '3 años o 100.000 km',
  batteryWarranty: '8 años o 120.000 km',
  spinFrameCount: 26,
  /** Editá el número con código de país (Uruguay: 598...) sin símbolos ni espacios */
  whatsappNumber: '59899000000',
  whatsappBaseMessage:
    'Hola, quiero consultar por el JMEV EV2 (USD 13.990) que vi en la ficha técnica interactiva.',
};

export const NAV_SECTIONS: NavSectionItem[] = [
  { id: 'hero', code: '01', label: 'Inicio', shortLabel: 'Inicio' },
  { id: 'explorar', code: '02', label: 'Showroom 3D', shortLabel: '3D & Rayos-X' },
  { id: 'cabina', code: '03', label: 'Cabina 9"', shortLabel: 'Cabina 9"' },
  { id: 'ficha', code: '04', label: 'Ficha Oficial', shortLabel: 'Ficha' },
];

export const HERO_METRICS = [
  {
    code: 'AUTONOMÍA CLTC',
    value: 200,
    suffix: ' km',
    decimals: 0,
    sub: 'Ciclo urbano eléctrico · Batería Litio',
  },
  {
    code: 'POTENCIA ELÉCTRICA',
    value: 40,
    suffix: ' hp',
    decimals: 0,
    sub: '30 kW · Motor síncrono imanes permanentes',
  },
  {
    code: 'TORQUE MÁXIMO',
    value: 85,
    suffix: ' N.m',
    decimals: 0,
    sub: 'Respuesta instantánea · Carga AC + DC CCS2',
  },
  {
    code: 'BATERÍA LITIO',
    value: 15.86,
    suffix: ' kWh',
    decimals: 2,
    sub: 'Optimización térmica · Garantía 8 años',
  },
];

export const SPIN_PRESETS = [
  { label: '3/4 Frontal', frameIndex: 0, angleDeg: 0 },
  { label: 'Perfil Izq.', frameIndex: 3, angleDeg: 42 },
  { label: 'Trasera 3/4', frameIndex: 6, angleDeg: 83 },
  { label: 'Trasera', frameIndex: 10, angleDeg: 138 },
  { label: 'Perfil Der.', frameIndex: 16, angleDeg: 222 },
  { label: 'Frente CCS2', frameIndex: 19, angleDeg: 263 },
];

export const XRAY_LAYERS: XRayLayerConfig[] = [
  {
    id: 'powertrain',
    code: 'RX-01',
    tabLabel: 'Tren Motriz & CCS2',
    headline: 'Propulsión 100% eléctrica y carga AC + DC',
    summary:
      'Motor síncrono de imanes permanentes de 30 kW (40 hp) y 85 N.m acoplado a batería de litio de 15,86 kWh en el piso con gestión térmica y conector universal CCS2.',
    cutawaySrc: './studio/cutaway_powertrain.webp',
    baseFrameSrc: './studio/frame_0020.webp',
    angleLabel: 'VISTA FRONTAL 3/4 DER · FRAME 20',
  },
  {
    id: 'safety',
    code: 'RX-02',
    tabLabel: 'Seguridad & Chasis',
    headline: 'Protección integral activa y pasiva de serie',
    summary:
      'Doble airbag frontal, apagado automático en colisión, frenos ABS + EBD con disco delantero, anclajes ISOFIX, columna plegable y monitoreo de neumáticos.',
    cutawaySrc: './studio/cutaway_safety.webp',
    baseFrameSrc: './studio/frame_0001.webp',
    angleLabel: 'VISTA FRONTAL 3/4 IZQ · FRAME 01',
  },
  {
    id: 'rear-tech',
    code: 'RX-03',
    tabLabel: 'Cabina 9" & Sensores',
    headline: 'Asistencia urbana y conectividad intuitiva',
    summary:
      'Pantalla central táctil de 9 pulgadas, cámara y sensores de reversa, 2 puertos USB, 2 parlantes y dirección asistida eléctrica EPS para maniobrar en 3,5 metros.',
    cutawaySrc: './studio/cutaway_rear.webp',
    baseFrameSrc: './studio/frame_0007.webp',
    angleLabel: 'VISTA TRASERA 3/4 IZQ · FRAME 07',
  },
];

export const XRAY_PINS: XRayPin[] = [
  // Powertrain
  {
    id: 'rx-motor',
    layer: 'powertrain',
    code: 'PT-01',
    xPercent: 64.5,
    yPercent: 52.5,
    title: 'Motor Síncrono de Imanes Permanentes',
    specBadge: '30 kW / 40 hp · 85 N.m',
    description:
      'Entrega torque inmediato desde 0 rpm, con velocidad máxima de 100 km/h, funcionamiento silencioso y mantenimiento mecánico mínimo.',
    accent: 'amber',
  },
  {
    id: 'rx-ccs2',
    layer: 'powertrain',
    code: 'PT-02',
    xPercent: 74.2,
    yPercent: 54.0,
    title: 'Cargador Estándar CCS2 (AC + DC)',
    specBadge: 'Carga AC + DC',
    description:
      'Puerto frontal con estándar europeo CCS2 compatible tanto con carga domiciliaria en corriente alterna (AC) como rápida pública en corriente continua (DC).',
    accent: 'cobalt',
  },
  {
    id: 'rx-battery',
    layer: 'powertrain',
    code: 'PT-03',
    xPercent: 44.0,
    yPercent: 54.8,
    title: 'Pack Batería de Litio con Gestión Térmica',
    specBadge: '15,86 kWh · 200 km CLTC',
    description:
      'Batería de litio montada bajo el piso para bajar el centro de gravedad. Incluye optimización de temperatura y garantía oficial de 8 años o 120.000 km.',
    accent: 'turquoise',
  },
  // Safety
  {
    id: 'rx-airbags',
    layer: 'safety',
    code: 'SF-01',
    xPercent: 51.0,
    yPercent: 37.0,
    title: 'Doble Airbag Frontal + Apagado en Colisión',
    specBadge: 'Conductor & Pasajero',
    description:
      'Airbag principal para conductor y acompañante, columna de dirección plegable y corte automático de alta tensión ante impacto.',
    accent: 'amber',
  },
  {
    id: 'rx-abs',
    layer: 'safety',
    code: 'SF-02',
    xPercent: 39.2,
    yPercent: 61.5,
    title: 'Frenos ABS + EBD + Asistencia en Pendientes',
    specBadge: 'Disco Del. / Tambor Tras.',
    description:
      'Frenos de disco delanteros y tambor trasero asistidos por ABS + EBD, HSA (Hill Start Assist), monitoreo de presión de neumáticos y alerta peatonal VSP.',
    accent: 'cobalt',
  },
  {
    id: 'rx-isofix',
    layer: 'safety',
    code: 'SF-03',
    xPercent: 65.5,
    yPercent: 45.8,
    title: 'Anclajes ISOFIX + Seguro para Niños',
    specBadge: 'Protección Familiar',
    description:
      'Puntos de fijación rígidos ISOFIX en plazas traseras combinados con traba mecánica de seguridad para niños en puertas posteriores.',
    accent: 'turquoise',
  },
  // Rear Tech
  {
    id: 'rx-screen',
    layer: 'rear-tech',
    code: 'CB-01',
    xPercent: 47.4,
    yPercent: 35.4,
    title: 'Pantalla de Control Central de 9 Pulgadas',
    specBadge: 'Display 9" · 2 USB · 2 Parlantes',
    description:
      'Centro multimedia con pantalla táctil de 9", conectividad inteligente, 2 puertos USB y proyección automática de cámara de reversa.',
    accent: 'turquoise',
  },
  {
    id: 'rx-sensors',
    layer: 'rear-tech',
    code: 'CB-02',
    xPercent: 77.8,
    yPercent: 51.5,
    title: 'Cámara y Sensores de Reversa',
    specBadge: 'Estacionamiento Asistido',
    description:
      'Sensores ultrasónicos traseros integrados al paragolpes junto con cámara de retroceso y luz de freno alta LED para máxima visibilidad.',
    accent: 'cobalt',
  },
  {
    id: 'rx-dimensions',
    layer: 'rear-tech',
    code: 'CB-03',
    xPercent: 68.5,
    yPercent: 41.2,
    title: 'Arquitectura Compacta de 5 Puertas',
    specBadge: '3500 mm · 890 kg',
    description:
      'Con 3,5 metros de largo, 2340 mm entre ejes y dirección eléctrica EPS, el EV2 aprovecha al máximo el espacio interior y estaciona en cualquier lugar.',
    accent: 'amber',
  },
];

export const OFFICIAL_COLORS: OfficialColorOption[] = [
  {
    id: 'celeste',
    code: 'CLR-01',
    name: 'Celeste Turquesa',
    finishType: 'Brillante Eléctrico',
    swatchHex: '#73C2D6',
    accentHex: '#009C96',
    imageSrc: './colors/ev2-celeste.webp',
    tagline: 'El tono insignia del JMEV EV2: fresco, luminoso y en sintonía directa con los acentos turquesa de la cabina.',
    interiorMatch: 'Bitono Claro · Molduras Turquesa EV2',
  },
  {
    id: 'negro',
    code: 'CLR-02',
    name: 'Negro Obsidiana',
    finishType: 'Sólido Profundo',
    swatchHex: '#181A1E',
    accentHex: '#2D81FF',
    imageSrc: './colors/ev2-negro.webp',
    tagline: 'Presencia urbana sobria y sofisticada que resalta las llantas diamantadas 165/65 R14 y la firma lumínica frontal.',
    interiorMatch: 'Bitono Claro · Molduras Turquesa EV2',
  },
  {
    id: 'blanco',
    code: 'CLR-03',
    name: 'Blanco Glaciar',
    finishType: 'Puro Satinado',
    swatchHex: '#F4F5F7',
    accentHex: '#009C96',
    imageSrc: './colors/ev2-blanco.webp',
    tagline: 'Estética minimalista y atemporal de alta visibilidad que potencia las líneas aerodinámicas del hatchback 5 puertas.',
    interiorMatch: 'Bitono Claro · Molduras Turquesa EV2',
  },
];

export const CABIN_GALLERY: CabinGalleryItem[] = [
  {
    id: 'cabina-panoramica',
    code: '01',
    tag: 'HABITÁCULO',
    title: 'Cabina Bitono Turquesa',
    caption:
      'Diseño limpio y luminoso con tablero envolvente, detalles en turquesa eléctrico, butacas bitono y ergonomía pensada para el día a día.',
    src: './gallery/detail_00.webp',
    accentHex: '#00A8A3',
    specRef: 'Equipamiento interior oficial',
  },
  {
    id: 'pantalla-central',
    code: '02',
    tag: 'MULTIMEDIA 9"',
    title: 'Pantalla de Control Central 9"',
    caption:
      'Interfaz táctil de 9 pulgadas de alta legibilidad con reproducción multimedia, radio, conectividad móvil y cámara de reversa.',
    src: './gallery/detail_03.webp',
    accentHex: '#2D81FF',
    specRef: 'Pantalla central 9" · 2 USB · 2 Parlantes',
  },
  {
    id: 'cluster-digital',
    code: '03',
    tag: 'TELEMETRÍA',
    title: 'Instrumental 100% Digital',
    caption:
      'Lectura inmediata de velocidad, autonomía disponible hasta 200 km CLTC, estado de batería de 15,86 kWh e indicador READY.',
    src: './gallery/detail_02.webp',
    accentHex: '#00A8A3',
    specRef: 'Monitoreo energía + TPMS',
  },
  {
    id: 'selector-rotativo',
    code: '04',
    tag: 'TRANSMISIÓN',
    title: 'Selector Rotativo Automático',
    caption:
      'Manejo sin embrague ni saltos de marcha: seleccioná Drive, Eco o Reversa con un giro suave y aprovechá el torque instantáneo de 85 N.m.',
    src: './gallery/detail_04.webp',
    accentHex: '#D97706',
    specRef: 'Motor síncrono 30 kW / 40 hp',
  },
  {
    id: 'volante-eps',
    code: '05',
    tag: 'DIRECCIÓN EPS',
    title: 'Volante Deportivo + EPS',
    caption:
      'Dirección asistida eléctrica liviana en ciudad y precisa en velocidad, con airbag principal del conductor y columna plegable.',
    src: './gallery/detail_01.webp',
    accentHex: '#2D81FF',
    specRef: 'EPS · Airbag conductor · Columna plegable',
  },
  {
    id: 'comandos-puertas',
    code: '06',
    tag: 'CONFORT',
    title: 'Mandos Eléctricos 5 Puertas',
    caption:
      'Comandos de vidrios eléctricos y bloqueo integrados al alcance de la mano, complementados con seguro para niños en puertas traseras.',
    src: './gallery/detail_05.webp',
    accentHex: '#00A8A3',
    specRef: 'Seguro infantil trasero · 5 puertas',
  },
  {
    id: 'sensores-traseros',
    code: '07',
    tag: 'ASISTENCIA',
    title: 'Cámara y Sensor de Reversa',
    caption:
      'Estacioná sin esfuerzo en espacios reducidos gracias a los sensores ultrasónicos traseros integrados y la asistencia visual en pantalla.',
    src: './gallery/detail_06.webp',
    accentHex: '#2D81FF',
    specRef: 'Cámara + sensor de reversa · Luz LED alta',
  },
];

export const SPEC_CATEGORIES: SpecCategoryMeta[] = [
  {
    id: 'principales',
    code: 'CAT-01',
    title: 'Características Principales',
    subtitle: 'Dimensiones, chasis, peso y suspensión',
  },
  {
    id: 'motor',
    code: 'CAT-02',
    title: 'Motor y Batería',
    subtitle: 'Tren motriz eléctrico, carga CCS2 y autonomía',
  },
  {
    id: 'seguridad',
    code: 'CAT-03',
    title: 'Seguridad',
    subtitle: 'Protección pasiva, frenado y alertas',
  },
  {
    id: 'equipamiento',
    code: 'CAT-04',
    title: 'Equipamiento',
    subtitle: 'Confort, asistencias y conectividad',
  },
];

export const OFFICIAL_SPECS: OfficialSpecItem[] = [
  // CARACTERÍSTICAS PRINCIPALES (7)
  {
    id: 'dim',
    category: 'principales',
    label: 'Dimensiones (largo × ancho × alto)',
    value: '3500 × 1646 × 1456 mm',
    highlight: true,
  },
  {
    id: 'wheelbase',
    category: 'principales',
    label: 'Distancia entre ejes',
    value: '2340 mm',
  },
  {
    id: 'weight',
    category: 'principales',
    label: 'Peso en vacío',
    value: '890 kg',
  },
  {
    id: 'topspeed',
    category: 'principales',
    label: 'Velocidad máxima',
    value: '100 km/h',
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
    label: 'Potencia máxima',
    value: '30 kW / 40 hp',
    highlight: true,
  },
  {
    id: 'torque',
    category: 'motor',
    label: 'Torque máximo',
    value: '85 N.m',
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
    value: 'Incluido de serie',
    included: true,
  },
  {
    id: 'charge-acdc',
    category: 'motor',
    label: 'Carga AC + DC',
    value: 'Incluido de serie',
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
    value: 'Incluido de serie',
    included: true,
  },
  {
    id: 'child-lock',
    category: 'seguridad',
    label: 'Seguro para niños en puerta trasera',
    value: 'Incluido de serie',
    included: true,
  },
  {
    id: 'crash-cutoff',
    category: 'seguridad',
    label: 'Apagado automático en colisión',
    value: 'Incluido de serie',
    included: true,
    highlight: true,
  },
  {
    id: 'airbag-driver',
    category: 'seguridad',
    label: 'Airbag principal del conductor',
    value: 'Incluido de serie',
    included: true,
    highlight: true,
  },
  {
    id: 'airbag-pass',
    category: 'seguridad',
    label: 'Airbag de pasajeros',
    value: 'Incluido de serie',
    included: true,
    highlight: true,
  },
  {
    id: 'tpms',
    category: 'seguridad',
    label: 'Monitoreo de la presión de neumáticos',
    value: 'Incluido de serie',
    included: true,
  },
  {
    id: 'brakes',
    category: 'seguridad',
    label: 'Freno de disco delantero, de tambor trasero',
    value: 'Incluido de serie',
    included: true,
  },
  {
    id: 'abs-ebd',
    category: 'seguridad',
    label: 'ABS + EBD',
    value: 'Incluido de serie',
    included: true,
    highlight: true,
  },
  {
    id: 'vsp',
    category: 'seguridad',
    label: 'Alerta sonora para peatones (VSP)',
    value: 'Incluido de serie',
    included: true,
  },

  // EQUIPAMIENTO (10)
  {
    id: 'headlights',
    category: 'equipamiento',
    label: 'Faros halógenos delanteros',
    value: 'Incluido de serie',
    included: true,
  },
  {
    id: 'led-brake',
    category: 'equipamiento',
    label: 'Luz de freno alta LED',
    value: 'Incluido de serie',
    included: true,
  },
  {
    id: 'eps',
    category: 'equipamiento',
    label: 'Dirección asistida eléctrica (EPS)',
    value: 'Incluido de serie',
    included: true,
    highlight: true,
  },
  {
    id: 'hsa',
    category: 'equipamiento',
    label: 'Sistema de asistencia en pendientes (HSA)',
    value: 'Incluido de serie',
    included: true,
    highlight: true,
  },
  {
    id: 'collapsible-col',
    category: 'equipamiento',
    label: 'Columna de dirección plegable',
    value: 'Incluido de serie',
    included: true,
  },
  {
    id: 'rear-cam',
    category: 'equipamiento',
    label: 'Cámara y sensor de reversa',
    value: 'Incluido de serie',
    included: true,
    highlight: true,
  },
  {
    id: 'screen-9',
    category: 'equipamiento',
    label: 'Pantalla de control central de 9 pulgadas',
    value: 'Incluido de serie',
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
    value: 'Incluido de serie',
    included: true,
  },
];
