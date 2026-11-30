import type {
  InventoryComponent,
  ComponentId,
  ComponentSpec,
  CompatibilitySpecsMap
} from '../types';

// ==========================================
// FUNCIÓN PARA CREAR PRODUCTOS
// ==========================================

function createItem<T extends ComponentId>(
  id: string,
  componentId: T,
  name: string,
  subtitle: string,
  imageUrl: string,
  powerDrawWatts: number,
  detailedSpecs: ComponentSpec[],
  compatibilitySpecs: CompatibilitySpecsMap[T],
  shortSummary: string,
  compatibilityNotes: string[],
  referenceEdition?: string
): InventoryComponent {
  return {
    id,
    componentId,
    name,
    subtitle,
    referenceEdition,
    imageUrl,
    powerDrawWatts,
    detailedSpecs,
    compatibilitySpecs,
    shortSummary,
    defaultExplanation: shortSummary,
    compatibilityNotes
  };
}

// ==========================================
// INVENTARIO GENERAL
// ==========================================

export const COMPONENT_INVENTORY: InventoryComponent[] = [

  // ==========================================
  // 1. PROCESADORES (CPU)
  // ==========================================

  createItem(
    "cpu-intel-i9-14900ks", "cpu",
    "Intel Core i9-14900KS",
    "Intel Core i9 / Raptor Lake Refresh",
    "/images/components/intel-i9-14900ks.png",
    253,
    [
      { label: "Núcleos / Hilos", value: "24 / 32", highlight: true },
      { label: "Frecuencia máxima", value: "6.20 GHz" },
      { label: "Caché L3", value: "36 MB" },
      { label: "Socket", value: "LGA 1700" },
      { label: "TDP Base (PBP)", value: "150 W" },
      { label: "Potencia Turbo Máxima (MTP)", value: "253 W (perfil Extreme hasta 320 W)" },
      { label: "Memoria soportada", value: "DDR5 hasta 5600 MT/s / DDR4 hasta 3200 MT/s" },
      { label: "Versión PCIe", value: "PCIe 5.0 y 4.0 (20 carriles)" },
      { label: "Gráficos integrados", value: "Intel UHD Graphics 770" }
    ],
    {
      socket: "LGA 1700",
      supportedMemoryTypes: ["DDR4","DDR5"],
      maxMemorySpeedMTs: 5600,
      maxMemoryCapacityGB: 192,
      pcieVersion: "5.0",
      hasIntegratedGraphics: true,
      tdpWatts: 150,
      maxPowerDrawWatts: 253
    },
    "Procesador Intel de gama entusiasta para gaming y productividad.",
    [
      "Compatible con placas base LGA 1700 DDR4 o DDR5 (series 600 y 700; puede requerir actualización de BIOS en chipsets serie 600).",
      "Requiere refrigeración líquida AIO de 360 mm de alto rendimiento para sostener cargas prolongadas sin estrangulamiento térmico.",
      "El perfil oficial Intel Default Performance fija el límite en 253 W; el perfil Extreme puede elevar el consumo hasta 320 W."
    ],
    "Intel Core i9-14900KS (Box, BX8071514900KS)"
  ),

  createItem(
    "cpu-intel-i7-14700k", "cpu",
    "Intel Core i7-14700K",
    "Intel Core i7 / Raptor Lake Refresh",
    "/images/components/intel-i7-14700k.png",
    253,
    [
      { label: "Núcleos / Hilos", value: "20 / 28", highlight: true },
      { label: "Frecuencia máxima", value: "5.60 GHz" },
      { label: "Caché L3", value: "33 MB" },
      { label: "Socket", value: "LGA 1700" },
      { label: "TDP Base (PBP)", value: "125 W" },
      { label: "Potencia Turbo Máxima (MTP)", value: "253 W" },
      { label: "Memoria soportada", value: "DDR5 hasta 5600 MT/s / DDR4 hasta 3200 MT/s" },
      { label: "Versión PCIe", value: "PCIe 5.0 y 4.0 (20 carriles)" },
      { label: "Gráficos integrados", value: "Intel UHD Graphics 770" }
    ],
    {
      socket: "LGA 1700",
      supportedMemoryTypes: ["DDR4","DDR5"],
      maxMemorySpeedMTs: 5600,
      maxMemoryCapacityGB: 192,
      pcieVersion: "5.0",
      hasIntegratedGraphics: true,
      tdpWatts: 125,
      maxPowerDrawWatts: 253
    },
    "Procesador de alto rendimiento para gaming y aplicaciones exigentes.",
    [
      "Compatible con placas base LGA 1700 DDR4 o DDR5.",
      "Se recomienda refrigeración líquida de 280/360 mm o disipador de aire de doble torre de gama alta debido a su MTP de 253 W."
    ],
    "Intel Core i7-14700K (Box, BX8071514700K)"
  ),

  createItem(
    "cpu-intel-i5-14600k", "cpu",
    "Intel Core i5-14600K",
    "Intel Core i5 / Raptor Lake Refresh",
    "/images/components/intel-i5-14600k.png",
    181,
    [
      { label: "Núcleos / Hilos", value: "14 / 20", highlight: true },
      { label: "Frecuencia máxima", value: "5.30 GHz" },
      { label: "Caché L3", value: "24 MB" },
      { label: "Socket", value: "LGA 1700" },
      { label: "TDP Base (PBP)", value: "125 W" },
      { label: "Potencia Turbo Máxima (MTP)", value: "181 W" },
      { label: "Memoria soportada", value: "DDR5 hasta 5600 MT/s / DDR4 hasta 3200 MT/s" },
      { label: "Versión PCIe", value: "PCIe 5.0 y 4.0 (20 carriles)" },
      { label: "Gráficos integrados", value: "Intel UHD Graphics 770" }
    ],
    {
      socket: "LGA 1700",
      supportedMemoryTypes: ["DDR4","DDR5"],
      maxMemorySpeedMTs: 5600,
      maxMemoryCapacityGB: 192,
      pcieVersion: "5.0",
      hasIntegratedGraphics: true,
      tdpWatts: 125,
      maxPowerDrawWatts: 181
    },
    "Procesador equilibrado para gaming y productividad.",
    [
      "Compatible con placas base LGA 1700 DDR4 o DDR5.",
      "Excelente compatibilidad térmica con disipadores de aire de doble torre como DeepCool AK620 o Noctua NH-D15."
    ],
    "Intel Core i5-14600K (Box, BX8071514600K)"
  ),

  createItem(
    "cpu-amd-ryzen-9-7950x3d", "cpu",
    "AMD Ryzen 9 7950X3D",
    "AMD Ryzen 9 / Zen 4",
    "/images/components/amd-ryzen-9-7950x3d.png",
    162,
    [
      { label: "Núcleos / Hilos", value: "16 / 32", highlight: true },
      { label: "Frecuencia máxima", value: "5.70 GHz" },
      { label: "Caché L3", value: "128 MB" },
      { label: "Socket", value: "AM5" },
      { label: "TDP Nominal", value: "120 W" },
      { label: "Consumo Máximo (PPT)", value: "162 W" },
      { label: "Memoria soportada", value: "Solo DDR5 (5200 MT/s nativo; óptimo 6000 MT/s EXPO)" },
      { label: "Versión PCIe", value: "PCIe 5.0 (28 carriles totales, 24 utilizables)" },
      { label: "Gráficos integrados", value: "AMD Radeon Graphics (2 núcleos RDNA 2)" }
    ],
    {
      socket: "AM5",
      supportedMemoryTypes: ["DDR5"],
      maxMemorySpeedMTs: 5200,
      maxMemoryCapacityGB: 128,
      pcieVersion: "5.0",
      hasIntegratedGraphics: true,
      tdpWatts: 120,
      maxPowerDrawWatts: 162
    },
    "Procesador AMD de gama alta con tecnología 3D V-Cache.",
    [
      "Solo compatible con placas base AM5 y memoria DDR5; incompatible con DDR4.",
      "Su TDP nominal es de 120 W, pero el límite real de paquete (PPT) utilizado para dimensionamiento energético es de 162 W."
    ],
    "AMD Ryzen 9 7950X3D (Box, 100-100000908WOF)"
  ),

  createItem(
    "cpu-amd-ryzen-7-7800x3d", "cpu",
    "AMD Ryzen 7 7800X3D",
    "AMD Ryzen 7 / Zen 4",
    "/images/components/amd-ryzen-7-7800x3d.png",
    120,
    [
      { label: "Núcleos / Hilos", value: "8 / 16", highlight: true },
      { label: "Frecuencia máxima", value: "5.00 GHz" },
      { label: "Caché L3", value: "96 MB" },
      { label: "Socket", value: "AM5" },
      { label: "TDP Nominal", value: "120 W" },
      { label: "Consumo Máximo (PPT)", value: "162 W (consumo típico en carga ~85-90 W)" },
      { label: "Memoria soportada", value: "Solo DDR5 (5200 MT/s nativo; óptimo 6000 MT/s EXPO)" },
      { label: "Versión PCIe", value: "PCIe 5.0 (28 carriles totales, 24 utilizables)" },
      { label: "Gráficos integrados", value: "AMD Radeon Graphics (2 núcleos RDNA 2)" }
    ],
    {
      socket: "AM5",
      supportedMemoryTypes: ["DDR5"],
      maxMemorySpeedMTs: 5200,
      maxMemoryCapacityGB: 128,
      pcieVersion: "5.0",
      hasIntegratedGraphics: true,
      tdpWatts: 120,
      maxPowerDrawWatts: 162
    },
    "Procesador especialmente orientado a videojuegos de alto rendimiento.",
    [
      "Solo compatible con placas base AM5 y memoria DDR5; incompatible con DDR4.",
      "Aunque su PPT de socket es 162 W, su diseño térmico con 3D V-Cache mantiene un consumo real muy contenido (~120 W máx. práctico)."
    ],
    "AMD Ryzen 7 7800X3D (Box, 100-100000910WOF)"
  ),

  createItem(
    "cpu-intel-i3-14100", "cpu",
    "Intel Core i3-14100",
    "4 núcleos / 8 hilos / hasta 4.7 GHz",
    "/images/components/intel-core-i3-14100.png",
    110,
    [
      { label: "Socket", value: "LGA 1700", highlight: true },
      { label: "Núcleos / Hilos", value: "4 núcleos P / 8 hilos" },
      { label: "Frecuencia", value: "3.5 GHz base / 4.7 GHz turbo" },
      { label: "TDP Base / Máximo", value: "60 W PBP / 110 W MTP" },
      { label: "Memoria soportada", value: "DDR5 hasta 4800 MT/s / DDR4 hasta 3200 MT/s" },
      { label: "Versión PCIe", value: "PCIe 5.0 y 4.0 (20 carriles)" },
      { label: "Gráficos integrados", value: "Intel UHD Graphics 730" }
    ],
    {
      socket: "LGA 1700",
      supportedMemoryTypes: ["DDR4","DDR5"],
      maxMemorySpeedMTs: 4800,
      maxMemoryCapacityGB: 192,
      pcieVersion: "5.0",
      hasIntegratedGraphics: true,
      tdpWatts: 60,
      maxPowerDrawWatts: 110
    },
    "Procesador de 4 núcleos con gráficos integrados UHD 730 ideal para PCs de oficina, estudio y gaming de entrada.",
    [
      "Compatible con placas LGA 1700 DDR4 y DDR5 (chipsets H610, B760 y Z790).",
      "Cuenta con gráficos integrados UHD 730, por lo que puede dar señal de video sin tarjeta gráfica dedicada."
    ],
    "Intel Core i3-14100 (Box, BX8071514100)"
  ),

  createItem(
    "cpu-intel-i5-12400f", "cpu",
    "Intel Core i5-12400F",
    "6 núcleos / 12 hilos / hasta 4.4 GHz",
    "/images/components/intel-core-i5-12400f.png",
    117,
    [
      { label: "Socket", value: "LGA 1700", highlight: true },
      { label: "Núcleos / Hilos", value: "6 núcleos P / 12 hilos" },
      { label: "Frecuencia", value: "2.5 GHz base / 4.4 GHz turbo" },
      { label: "TDP Base / Máximo", value: "65 W PBP / 117 W MTP" },
      { label: "Memoria soportada", value: "DDR5 hasta 4800 MT/s / DDR4 hasta 3200 MT/s" },
      { label: "Versión PCIe", value: "PCIe 5.0 y 4.0 (20 carriles)" },
      { label: "Gráficos integrados", value: "No (requiere GPU dedicada)" }
    ],
    {
      socket: "LGA 1700",
      supportedMemoryTypes: ["DDR4","DDR5"],
      maxMemorySpeedMTs: 4800,
      maxMemoryCapacityGB: 128,
      pcieVersion: "5.0",
      hasIntegratedGraphics: false,
      tdpWatts: 65,
      maxPowerDrawWatts: 117
    },
    "Procesador de 6 núcleos sin gráficos integrados con excelente relación rendimiento-precio para gaming en 1080p.",
    [
      "Modelo serie F sin gráficos integrados: requiere obligatoriamente una tarjeta gráfica dedicada para dar salida de video.",
      "Compatible con placas LGA 1700 DDR4 y DDR5 y se refrigera con holgura mediante disipadores de aire de 120 mm."
    ],
    "Intel Core i5-12400F (Box, BX8071512400F)"
  ),

  createItem(
    "cpu-amd-ryzen-5-7500f", "cpu",
    "AMD Ryzen 5 7500F",
    "6 núcleos / 12 hilos / hasta 5.0 GHz",
    "/images/components/amd-ryzen-5-7500f.png",
    88,
    [
      { label: "Socket", value: "AM5", highlight: true },
      { label: "Núcleos / Hilos", value: "6 núcleos / 12 hilos" },
      { label: "Frecuencia", value: "3.7 GHz base / 5.0 GHz boost" },
      { label: "TDP Nominal / PPT", value: "65 W TDP / 88 W PPT" },
      { label: "Memoria soportada", value: "Solo DDR5 (5200 MT/s nativo)" },
      { label: "Versión PCIe", value: "PCIe 5.0 (28 carriles totales, 24 utilizables)" },
      { label: "Gráficos integrados", value: "No (requiere GPU dedicada)" }
    ],
    {
      socket: "AM5",
      supportedMemoryTypes: ["DDR5"],
      maxMemorySpeedMTs: 5200,
      maxMemoryCapacityGB: 128,
      pcieVersion: "5.0",
      hasIntegratedGraphics: false,
      tdpWatts: 65,
      maxPowerDrawWatts: 88
    },
    "Procesador AM5 Zen 4 eficiente de 6 núcleos sin gráficos integrados orientado a equipos gaming DDR5 de gama media.",
    [
      "No incluye gráficos integrados: requiere obligatoriamente tarjeta gráfica dedicada.",
      "Solo compatible con placas base AM5 y memoria DDR5; su PPT de 88 W permite refrigerarlo con disipadores compactos de torre simple."
    ],
    "AMD Ryzen 5 7500F (MPK, 100-000000597)"
  ),

  createItem(
    "cpu-amd-ryzen-5-7600", "cpu",
    "AMD Ryzen 5 7600",
    "6 núcleos / 12 hilos / hasta 5.1 GHz",
    "/images/components/amd-ryzen-5-7600.png",
    88,
    [
      { label: "Socket", value: "AM5", highlight: true },
      { label: "Núcleos / Hilos", value: "6 núcleos / 12 hilos" },
      { label: "Frecuencia", value: "3.8 GHz base / 5.1 GHz boost" },
      { label: "TDP Nominal / PPT", value: "65 W TDP / 88 W PPT" },
      { label: "Memoria soportada", value: "Solo DDR5 (5200 MT/s nativo; óptimo 6000 MT/s EXPO)" },
      { label: "Versión PCIe", value: "PCIe 5.0 (28 carriles totales, 24 utilizables)" },
      { label: "Gráficos integrados", value: "AMD Radeon Graphics (2 núcleos RDNA 2)" }
    ],
    {
      socket: "AM5",
      supportedMemoryTypes: ["DDR5"],
      maxMemorySpeedMTs: 5200,
      maxMemoryCapacityGB: 128,
      pcieVersion: "5.0",
      hasIntegratedGraphics: true,
      tdpWatts: 65,
      maxPowerDrawWatts: 88
    },
    "Procesador AM5 de gama media con bajo consumo energético, arquitectura Zen 4 y gráficos integrados Radeon.",
    [
      "Solo compatible con placas base AM5 (A620, B650, X670E) y memoria DDR5.",
      "Incorpora gráficos integrados básicos RDNA 2 útiles para diagnóstico o uso de oficina sin GPU dedicada."
    ],
    "AMD Ryzen 5 7600 (Box, 100-100001015BOX)"
  ),


  // ==========================================
  // 2. TARJETAS GRÁFICAS (GPU)
  // ==========================================

  createItem(
    "gpu-rtx-4090", "gpu",
    "NVIDIA GeForce RTX 4090",
    "GeForce RTX 40 / Ada Lovelace",
    "/images/components/rtx-4090.png",
    450,
    [
      { label: "Núcleos CUDA", value: "16,384", highlight: true },
      { label: "Memoria", value: "24 GB GDDR6X" },
      { label: "Bus", value: "384-bit" },
      { label: "Interfaz", value: "PCIe 4.0 x16" },
      { label: "Consumo", value: "450 W" },
      { label: "Largo físico", value: "304 mm" },
      { label: "Grosor", value: "3 slots (61 mm)" },
      { label: "Conector de alimentación", value: "1x 16-pin 12VHPWR (600 W)" },
      { label: "Fuente recomendada", value: "850 W mínimo (recomendado 1000 W ATX 3.0/3.1)" }
    ],
    {
      pcieInterface: "PCIe 4.0 x16",
      lengthMm: 304,
      slotWidth: 3,
      powerConnectors: "1x 16-pin 12VHPWR (o 4x 8-pin PCIe mediante adaptador)",
      requires12Vhpwr: true,
      recommendedPsuWatts: 850,
      powerDrawWatts: 450
    },
    "Tarjeta gráfica de gama entusiasta para gaming 4K y creación de contenido.",
    [
      "Requiere cable nativo 12VHPWR / 12V-2x6 (fuente ATX 3.0/3.1) o el adaptador incluido a 4 conectores PCIe de 8 pines.",
      "Verificar al menos 304 mm de espacio libre de GPU en el gabinete y margen lateral suficiente para no doblar el conector 12VHPWR."
    ],
    "NVIDIA GeForce RTX 4090 Founders Edition"
  ),

  createItem(
    "gpu-rtx-4080-super", "gpu",
    "NVIDIA GeForce RTX 4080 SUPER",
    "GeForce RTX 40 / Ada Lovelace",
    "/images/components/rtx-4080-super.png",
    320,
    [
      { label: "Núcleos CUDA", value: "10,240", highlight: true },
      { label: "Memoria", value: "16 GB GDDR6X" },
      { label: "Bus", value: "256-bit" },
      { label: "Interfaz", value: "PCIe 4.0 x16" },
      { label: "Consumo", value: "320 W" },
      { label: "Largo físico", value: "304 mm" },
      { label: "Grosor", value: "3 slots (61 mm)" },
      { label: "Conector de alimentación", value: "1x 16-pin 12VHPWR" },
      { label: "Fuente recomendada", value: "750 W mínimo" }
    ],
    {
      pcieInterface: "PCIe 4.0 x16",
      lengthMm: 304,
      slotWidth: 3,
      powerConnectors: "1x 16-pin 12VHPWR (o 3x 8-pin PCIe mediante adaptador)",
      requires12Vhpwr: true,
      recommendedPsuWatts: 750,
      powerDrawWatts: 320
    },
    "Tarjeta gráfica de alto rendimiento para gaming avanzado.",
    [
      "Requiere conector 12VHPWR / 12V-2x6 nativo o adaptador a 3 conectores PCIe de 8 pines.",
      "Ocupa 3 ranuras de expansión y mide 304 mm de largo en su edición Founders Edition."
    ],
    "NVIDIA GeForce RTX 4080 SUPER Founders Edition"
  ),

  createItem(
    "gpu-rtx-4070-super", "gpu",
    "NVIDIA GeForce RTX 4070 SUPER",
    "GeForce RTX 40 / Ada Lovelace",
    "/images/components/rtx-4070-super.png",
    220,
    [
      { label: "Núcleos CUDA", value: "7,168", highlight: true },
      { label: "Memoria", value: "12 GB GDDR6X" },
      { label: "Bus", value: "192-bit" },
      { label: "Interfaz", value: "PCIe 4.0 x16" },
      { label: "Consumo", value: "220 W" },
      { label: "Largo físico", value: "244 mm" },
      { label: "Grosor", value: "2 slots (40 mm)" },
      { label: "Conector de alimentación", value: "1x 16-pin 12VHPWR" },
      { label: "Fuente recomendada", value: "650 W mínimo" }
    ],
    {
      pcieInterface: "PCIe 4.0 x16",
      lengthMm: 244,
      slotWidth: 2,
      powerConnectors: "1x 16-pin 12VHPWR (o 2x 8-pin PCIe mediante adaptador)",
      requires12Vhpwr: true,
      recommendedPsuWatts: 650,
      powerDrawWatts: 220
    },
    "GPU equilibrada para gaming en altas resoluciones.",
    [
      "Diseño compacto de 244 mm y 2 slots, compatible con la mayoría de gabinetes ATX y Micro-ATX.",
      "Utiliza conector 12VHPWR; incluye adaptador a 2 conectores PCIe de 8 pines para fuentes ATX 2.x."
    ],
    "NVIDIA GeForce RTX 4070 SUPER Founders Edition"
  ),

  createItem(
    "gpu-rx-7900-xtx", "gpu",
    "AMD Radeon RX 7900 XTX",
    "Radeon RX 7000 / RDNA 3",
    "/images/components/rx-7900-xtx.png",
    355,
    [
      { label: "Unidades de cómputo", value: "96", highlight: true },
      { label: "Memoria", value: "24 GB GDDR6" },
      { label: "Bus", value: "384-bit" },
      { label: "Interfaz", value: "PCIe 4.0 x16" },
      { label: "Consumo", value: "355 W" },
      { label: "Largo físico", value: "287 mm" },
      { label: "Grosor", value: "2.5 slots (51 mm)" },
      { label: "Conector de alimentación", value: "2x 8-pin PCIe estándar" },
      { label: "Fuente recomendada", value: "800 W mínimo" }
    ],
    {
      pcieInterface: "PCIe 4.0 x16",
      lengthMm: 287,
      slotWidth: 2.5,
      powerConnectors: "2x 8-pin PCIe",
      requires12Vhpwr: false,
      recommendedPsuWatts: 800,
      powerDrawWatts: 355
    },
    "Tarjeta gráfica AMD de alto rendimiento para videojuegos y creación de contenido.",
    [
      "No requiere conector 12VHPWR; utiliza 2 conectores PCIe de 8 pines convencionales (se recomienda usar 2 cables independientes desde la PSU).",
      "Largo de 287 mm y grosor de 2.5 slots en el modelo de referencia AMD."
    ],
    "AMD Radeon RX 7900 XTX Reference (MBA)"
  ),

  createItem(
    "gpu-rx-7800-xt", "gpu",
    "AMD Radeon RX 7800 XT",
    "Radeon RX 7000 / RDNA 3",
    "/images/components/rx-7800-xt.png",
    263,
    [
      { label: "Unidades de cómputo", value: "60", highlight: true },
      { label: "Memoria", value: "16 GB GDDR6" },
      { label: "Bus", value: "256-bit" },
      { label: "Interfaz", value: "PCIe 4.0 x16" },
      { label: "Consumo", value: "263 W" },
      { label: "Largo físico", value: "267 mm" },
      { label: "Grosor", value: "2.5 slots (50 mm)" },
      { label: "Conector de alimentación", value: "2x 8-pin PCIe estándar" },
      { label: "Fuente recomendada", value: "700 W mínimo" }
    ],
    {
      pcieInterface: "PCIe 4.0 x16",
      lengthMm: 267,
      slotWidth: 2.5,
      powerConnectors: "2x 8-pin PCIe",
      requires12Vhpwr: false,
      recommendedPsuWatts: 700,
      powerDrawWatts: 263
    },
    "GPU orientada al gaming de alto rendimiento en 1440p.",
    [
      "No requiere conector 12VHPWR; se alimenta mediante 2 conectores PCIe de 8 pines.",
      "Con 267 mm de longitud y 2.5 slots de grosor, encaja fácilmente en la mayoría de gabinetes de torre media."
    ],
    "AMD Radeon RX 7800 XT Reference (MBA)"
  ),

  createItem(
    "gpu-rx-6600", "gpu",
    "AMD Radeon RX 6600 8GB",
    "8 GB GDDR6 / 1080p Entrada",
    "/images/components/sapphire-pulse-rx-6600.png",
    132,
    [
      { label: "Memoria VRAM", value: "8 GB GDDR6", highlight: true },
      { label: "Interfaz PCIe", value: "PCIe 4.0 x8" },
      { label: "Largo físico", value: "193 mm" },
      { label: "Grosor", value: "2 slots (40 mm)" },
      { label: "Conector de alimentación", value: "1 x 8-pin PCIe" },
      { label: "Consumo (TBP)", value: "132 W" },
      { label: "Fuente recomendada", value: "500 W mínimo" }
    ],
    {
      pcieInterface: "PCIe 4.0 x8",
      lengthMm: 193,
      slotWidth: 2,
      powerConnectors: "1x 8-pin PCIe",
      requires12Vhpwr: false,
      recommendedPsuWatts: 500,
      powerDrawWatts: 132
    },
    "Tarjeta gráfica compacta de doble ventilador orientada a gaming en 1080p con bajo consumo eléctrico.",
    [
      "No requiere conector 12VHPWR; opera con un único conector PCIe de 8 pines y fuentes desde 500 W.",
      "Su longitud ultracompacta de 193 mm y grosor de 2 slots la hacen compatible con todos los gabinetes Micro-ATX y ATX."
    ],
    "Sapphire PULSE AMD Radeon RX 6600 8GB (11310-01-20G)"
  ),

  createItem(
    "gpu-rx-7600", "gpu",
    "AMD Radeon RX 7600 8GB",
    "8 GB GDDR6 / RDNA 3 / 1080p",
    "/images/components/sapphire-pulse-rx-7600.png",
    165,
    [
      { label: "Memoria VRAM", value: "8 GB GDDR6", highlight: true },
      { label: "Interfaz PCIe", value: "PCIe 4.0 x8" },
      { label: "Largo físico", value: "240 mm" },
      { label: "Grosor", value: "2 slots (44 mm)" },
      { label: "Conector de alimentación", value: "1 x 8-pin PCIe" },
      { label: "Consumo (TBP)", value: "165 W" },
      { label: "Fuente recomendada", value: "550 W mínimo" }
    ],
    {
      pcieInterface: "PCIe 4.0 x8",
      lengthMm: 240,
      slotWidth: 2,
      powerConnectors: "1x 8-pin PCIe",
      requires12Vhpwr: false,
      recommendedPsuWatts: 550,
      powerDrawWatts: 165
    },
    "Gráfica RDNA 3 de gama media-baja con codificación AV1 y sólido desempeño en 1080p a tasas altas.",
    [
      "Utiliza 1 conector PCIe de 8 pines convencional (sin 12VHPWR) y requiere una fuente de al menos 550 W.",
      "Largo de 240 mm y grosor de 2 slots apto para gabinetes compactos Micro-ATX."
    ],
    "Sapphire PULSE AMD Radeon RX 7600 8GB (11324-01-20G)"
  ),

  createItem(
    "gpu-rtx-4060", "gpu",
    "NVIDIA GeForce RTX 4060 8GB",
    "8 GB GDDR6 / DLSS 3 / 1080p",
    "/images/components/asus-dual-rtx-4060.png",
    115,
    [
      { label: "Memoria VRAM", value: "8 GB GDDR6", highlight: true },
      { label: "Interfaz PCIe", value: "PCIe 4.0 x8" },
      { label: "Largo físico", value: "227 mm" },
      { label: "Grosor", value: "2.5 slots (50 mm)" },
      { label: "Conector de alimentación", value: "1 x 8-pin PCIe" },
      { label: "Consumo (TGP)", value: "115 W" },
      { label: "Fuente recomendada", value: "550 W mínimo" }
    ],
    {
      pcieInterface: "PCIe 4.0 x8",
      lengthMm: 227,
      slotWidth: 2.5,
      powerConnectors: "1x 8-pin PCIe",
      requires12Vhpwr: false,
      recommendedPsuWatts: 550,
      powerDrawWatts: 115
    },
    "Tarjeta gráfica Ada Lovelace muy eficiente con DLSS 3 y consumo reducido de 115 W.",
    [
      "A diferencia de las RTX 4070+ Founders Edition, este modelo emplea 1 conector PCIe de 8 pines estándar sin necesidad de adaptador 12VHPWR.",
      "Compacta (227 mm) y silenciosa, compatible con fuentes ATX 2.x de 550 W o superiores."
    ],
    "ASUS Dual GeForce RTX 4060 OC Edition 8GB (DUAL-RTX4060-O8G)"
  ),

  createItem(
    "gpu-rtx-4060-ti-8gb", "gpu",
    "NVIDIA GeForce RTX 4060 Ti 8GB",
    "8 GB GDDR6 / DLSS 3 / 1080p-1440p",
    "/images/components/msi-ventus-rtx-4060-ti-8gb.png",
    160,
    [
      { label: "Memoria VRAM", value: "8 GB GDDR6", highlight: true },
      { label: "Interfaz PCIe", value: "PCIe 4.0 x8" },
      { label: "Largo físico", value: "199 mm" },
      { label: "Grosor", value: "2 slots (42 mm)" },
      { label: "Conector de alimentación", value: "1 x 8-pin PCIe" },
      { label: "Consumo (TGP)", value: "160 W" },
      { label: "Fuente recomendada", value: "550 W mínimo" }
    ],
    {
      pcieInterface: "PCIe 4.0 x8",
      lengthMm: 199,
      slotWidth: 2,
      powerConnectors: "1x 8-pin PCIe",
      requires12Vhpwr: false,
      recommendedPsuWatts: 550,
      powerDrawWatts: 160
    },
    "GPU de gama media compacta de doble ventilador con soporte DLSS 3 y conector PCIe tradicional de 8 pines.",
    [
      "Edición personalizada MSI con conector estándar de 1x 8-pin PCIe (no requiere 12VHPWR).",
      "Con solo 199 mm de largo y 2 slots, encaja holgadamente en gabinetes Micro-ATX compactos como ASUS Prime AP201 o Q300L V2."
    ],
    "MSI GeForce RTX 4060 Ti VENTUS 2X BLACK 8G OC (G406TV2B8C)"
  ),


  // ==========================================
  // 3. MEMORIAS RAM
  // ==========================================

  createItem(
    "ram-corsair-vengeance-32gb", "ram",
    "Corsair Vengeance DDR5 32GB",
    "2 x 16 GB / 6000 MT/s",
    "/images/components/corsair-vengeance.png",
    10,
    [
      { label: "Capacidad", value: "32 GB", highlight: true },
      { label: "Configuración", value: "2 x 16 GB" },
      { label: "Tipo", value: "DDR5" },
      { label: "Frecuencia", value: "6000 MT/s" },
      { label: "Formato", value: "DIMM" },
      { label: "Latencia CAS", value: "CL30-36-36-76" },
      { label: "Altura del módulo", value: "35 mm (perfil bajo)" },
      { label: "Perfil OC", value: "Intel XMP 3.0 y AMD EXPO" }
    ],
    {
      memoryType: "DDR5",
      capacityGB: 32,
      modulesCount: 2,
      speedMTs: 6000,
      casLatency: "CL30",
      heightMm: 35,
      ocProfile: "XMP/EXPO"
    },
    "Memoria DDR5 para equipos gaming y estaciones de trabajo.",
    [
      "Compatible exclusivamente con placas base DDR5; incompatible con ASUS TUF GAMING B760-PLUS WIFI D4.",
      "Su altura de 35 mm es compatible con DeepCool AK620 (43 mm) y requiere elevar ligeramente el ventilador frontal en Noctua NH-D15 (32 mm estándar)."
    ],
    "Corsair VENGEANCE DDR5 32GB (2x16GB) 6000MT/s CL30 (CMK32GX5M2B6000Z30)"
  ),

  createItem(
    "ram-gskill-trident-64gb", "ram",
    "G.Skill Trident Z5 RGB 64GB",
    "2 x 32 GB / DDR5",
    "/images/components/gskill-trident-z5.png",
    14,
    [
      { label: "Capacidad", value: "64 GB", highlight: true },
      { label: "Configuración", value: "2 x 32 GB" },
      { label: "Tipo", value: "DDR5" },
      { label: "Frecuencia", value: "6400 MT/s" },
      { label: "Iluminación", value: "RGB" },
      { label: "Latencia CAS", value: "CL32-39-39-102" },
      { label: "Altura del módulo", value: "42 mm" },
      { label: "Perfil OC", value: "Intel XMP 3.0" }
    ],
    {
      memoryType: "DDR5",
      capacityGB: 64,
      modulesCount: 2,
      speedMTs: 6400,
      casLatency: "CL32",
      heightMm: 42,
      ocProfile: "XMP"
    },
    "Memoria de gran capacidad para gaming y productividad.",
    [
      "Compatible exclusivamente con placas base DDR5.",
      "Su altura de 42 mm encaja justo debajo del DeepCool AK620 (holgura de 43 mm), pero supera la holgura estándar de doble ventilador del Noctua NH-D15 (32 mm)."
    ],
    "G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5-6400 CL32 (F5-6400J3239G32GX2-TZ5RK)"
  ),

  createItem(
    "ram-kingston-fury-32gb", "ram",
    "Kingston Fury Beast 32GB",
    "2 x 16 GB / DDR5",
    "/images/components/kingston-fury.png",
    10,
    [
      { label: "Capacidad", value: "32 GB", highlight: true },
      { label: "Configuración", value: "2 x 16 GB" },
      { label: "Tipo", value: "DDR5" },
      { label: "Frecuencia", value: "6000 MT/s" },
      { label: "Formato", value: "DIMM" },
      { label: "Latencia CAS", value: "CL36-38-38" },
      { label: "Altura del módulo", value: "35 mm (34.9 mm oficiales)" },
      { label: "Perfil OC", value: "Intel XMP 3.0 y AMD EXPO" }
    ],
    {
      memoryType: "DDR5",
      capacityGB: 32,
      modulesCount: 2,
      speedMTs: 6000,
      casLatency: "CL36",
      heightMm: 35,
      ocProfile: "XMP/EXPO"
    },
    "Memoria DDR5 para configuraciones modernas.",
    [
      "Compatible exclusivamente con placas base DDR5.",
      "Certificada para perfiles tanto Intel XMP como AMD EXPO, con disipador de perfil bajo (35 mm)."
    ],
    "Kingston FURY Beast DDR5 32GB (2x16GB) 6000MT/s CL36 (KF560C36BBEK2-32)"
  ),

  createItem(
    "ram-corsair-dominator-64gb", "ram",
    "Corsair Dominator Titanium 64GB",
    "2 x 32 GB / DDR5",
    "/images/components/corsair-dominator.png",
    16,
    [
      { label: "Capacidad", value: "64 GB", highlight: true },
      { label: "Configuración", value: "2 x 32 GB" },
      { label: "Tipo", value: "DDR5" },
      { label: "Frecuencia", value: "6000 MT/s" },
      { label: "Iluminación", value: "RGB" },
      { label: "Latencia CAS", value: "CL30-36-36-76" },
      { label: "Altura del módulo", value: "57 mm (56.75 mm con barra superior RGB)" },
      { label: "Perfil OC", value: "Intel XMP 3.0" }
    ],
    {
      memoryType: "DDR5",
      capacityGB: 64,
      modulesCount: 2,
      speedMTs: 6000,
      casLatency: "CL30",
      heightMm: 57,
      ocProfile: "XMP"
    },
    "Memoria premium para equipos de alto rendimiento.",
    [
      "Módulos muy altos (57 mm): colisionan con el ventilador frontal de disipadores de aire de doble torre como DeepCool AK620 (43 mm) y Noctua NH-D15 (32 mm en doble ventilador).",
      "Se recomienda emparejar con refrigeración líquida AIO o usar NH-D15 en configuración de un solo ventilador (hasta 64 mm)."
    ],
    "Corsair DOMINATOR TITANIUM RGB 64GB (2x32GB) DDR5-6000 CL30 (CMP64GX5M2B6000C30)"
  ),

  createItem(
    "ram-gskill-ripjaws-32gb", "ram",
    "G.Skill Ripjaws S5 32GB",
    "2 x 16 GB / DDR5",
    "/images/components/gskill-ripjaws.png",
    10,
    [
      { label: "Capacidad", value: "32 GB", highlight: true },
      { label: "Configuración", value: "2 x 16 GB" },
      { label: "Tipo", value: "DDR5" },
      { label: "Frecuencia", value: "6000 MT/s" },
      { label: "Formato", value: "DIMM" },
      { label: "Latencia CAS", value: "CL30-40-40-96" },
      { label: "Altura del módulo", value: "33 mm (perfil ultrabajo)" },
      { label: "Perfil OC", value: "Intel XMP 3.0" }
    ],
    {
      memoryType: "DDR5",
      capacityGB: 32,
      modulesCount: 2,
      speedMTs: 6000,
      casLatency: "CL30",
      heightMm: 33,
      ocProfile: "XMP"
    },
    "Memoria DDR5 de perfil discreto para equipos modernos.",
    [
      "Diseño de perfil ultrabajo de 33 mm ideal para máxima compatibilidad con disipadores de aire grandes.",
      "Compatible exclusivamente con placas base DDR5."
    ],
    "G.Skill Ripjaws S5 32GB (2x16GB) DDR5-6000 CL30 (F5-6000J3040F16GX2-RS5K)"
  ),

  createItem(
    "ram-corsair-vengeance-lpx-16gb-d4", "ram",
    "Corsair Vengeance LPX 16GB DDR4",
    "2 x 8 GB / 3200 MT/s",
    "/images/components/corsair-vengeance-lpx-16gb-ddr4.png",
    6,
    [
      { label: "Capacidad", value: "16 GB", highlight: true },
      { label: "Configuración", value: "2 x 8 GB" },
      { label: "Tipo", value: "DDR4" },
      { label: "Frecuencia", value: "3200 MT/s" },
      { label: "Latencia CAS", value: "CL16-18-18-36" },
      { label: "Altura del módulo", value: "31 mm (perfil bajo)" },
      { label: "Perfil OC", value: "Intel XMP 2.0" }
    ],
    {
      memoryType: "DDR4",
      capacityGB: 16,
      modulesCount: 2,
      speedMTs: 3200,
      casLatency: "CL16",
      heightMm: 31,
      ocProfile: "XMP"
    },
    "Kit DDR4 de perfil ultrabajo diseñado para equipos gaming de entrada y máxima compatibilidad con disipadores de aire.",
    [
      "Compatible únicamente con placas base DDR4 (como ASUS TUF B760-PLUS D4, Gigabyte B760M DS3H DDR4 y MSI PRO H610M-G DDR4).",
      "Su altura de 31 mm garantiza holgura total incluso bajo disipadores de aire de doble torre como Noctua NH-D15 (32 mm)."
    ],
    "Corsair VENGEANCE LPX 16GB (2x8GB) DDR4-3200 CL16 (CMK16GX4M2B3200C16)"
  ),

  createItem(
    "ram-kingston-fury-beast-32gb-d4", "ram",
    "Kingston FURY Beast 32GB DDR4",
    "2 x 16 GB / 3600 MT/s",
    "/images/components/kingston-fury-beast-32gb-ddr4.png",
    8,
    [
      { label: "Capacidad", value: "32 GB", highlight: true },
      { label: "Configuración", value: "2 x 16 GB" },
      { label: "Tipo", value: "DDR4" },
      { label: "Frecuencia", value: "3600 MT/s" },
      { label: "Latencia CAS", value: "CL18-22-22" },
      { label: "Altura del módulo", value: "34 mm (34.1 mm oficiales)" },
      { label: "Perfil OC", value: "Intel XMP 2.0" }
    ],
    {
      memoryType: "DDR4",
      capacityGB: 32,
      modulesCount: 2,
      speedMTs: 3600,
      casLatency: "CL18",
      heightMm: 34,
      ocProfile: "XMP"
    },
    "Kit DDR4 de 32 GB con disipador compacto pensado para multitarea y juegos exigentes en plataformas DDR4.",
    [
      "Compatible únicamente con placas base DDR4; en chipsets Intel H610 operará a un máximo de 3200 MT/s por límite del chipset.",
      "Altura de 34 mm apta para DeepCool AK400, Thermalright Assassin X 120 y DeepCool AK620 sin recolocar ventiladores."
    ],
    "Kingston FURY Beast 32GB (2x16GB) DDR4-3600 CL18 (KF436C18BBK2/32)"
  ),

  createItem(
    "ram-corsair-vengeance-rgb-pro-32gb-d4", "ram",
    "Corsair Vengeance RGB Pro 32GB DDR4",
    "2 x 16 GB / 3600 MT/s RGB",
    "/images/components/corsair-vengeance-rgb-pro-32gb-ddr4.png",
    10,
    [
      { label: "Capacidad", value: "32 GB", highlight: true },
      { label: "Configuración", value: "2 x 16 GB" },
      { label: "Tipo", value: "DDR4" },
      { label: "Frecuencia", value: "3600 MT/s" },
      { label: "Latencia CAS", value: "CL18-22-22-42" },
      { label: "Altura del módulo", value: "51 mm (perfil alto RGB)" },
      { label: "Perfil OC", value: "Intel XMP 2.0" }
    ],
    {
      memoryType: "DDR4",
      capacityGB: 32,
      modulesCount: 2,
      speedMTs: 3600,
      casLatency: "CL18",
      heightMm: 51,
      ocProfile: "XMP"
    },
    "Memoria DDR4 de 32 GB con iluminación RGB direccionable de 10 zonas por módulo y estética de perfil alto.",
    [
      "Compatible exclusivamente con placas base DDR4; ideal para ASUS TUF GAMING B760-PLUS WIFI D4 y Gigabyte B760M DS3H DDR4.",
      "Por su altura de 51 mm, colisiona con el ventilador frontal de disipadores de doble torre (Noctua NH-D15 32 mm y DeepCool AK620 43 mm); se recomienda refrigeración líquida AIO o torre simple desplazada."
    ],
    "Corsair VENGEANCE RGB PRO 32GB (2x16GB) DDR4-3600 CL18 (CMW32GX4M2D3600C18)"
  ),

  createItem(
    "ram-kingston-fury-beast-16gb-d5", "ram",
    "Kingston FURY Beast 16GB DDR5",
    "2 x 8 GB / 5200 MT/s",
    "/images/components/kingston-fury-beast-16gb-ddr5.png",
    8,
    [
      { label: "Capacidad", value: "16 GB", highlight: true },
      { label: "Configuración", value: "2 x 8 GB" },
      { label: "Tipo", value: "DDR5" },
      { label: "Frecuencia", value: "5200 MT/s" },
      { label: "Latencia CAS", value: "CL36-40-40" },
      { label: "Altura del módulo", value: "35 mm (34.9 mm oficiales)" },
      { label: "Perfil OC", value: "Intel XMP 3.0 y AMD EXPO" }
    ],
    {
      memoryType: "DDR5",
      capacityGB: 16,
      modulesCount: 2,
      speedMTs: 5200,
      casLatency: "CL36",
      heightMm: 35,
      ocProfile: "XMP/EXPO"
    },
    "Kit DDR5 de entrada certificado con perfiles XMP y EXPO para sistemas modernos de gama económica y media.",
    [
      "Compatible únicamente con placas base DDR5 (AM5 o LGA 1700 DDR5); incompatible con placas DDR4.",
      "Incluye perfiles AMD EXPO e Intel XMP 3.0 con disipador de perfil bajo (35 mm)."
    ],
    "Kingston FURY Beast DDR5 16GB (2x8GB) 5200MT/s CL36 (KF552C36BBEK2-16)"
  ),


  // ==========================================
  // 4. PLACAS BASE
  // ==========================================

  createItem(
    "mb-asus-rog-maximus-z790", "motherboard",
    "ASUS ROG Maximus Z790 Hero",
    "Intel Z790 / ATX",
    "/images/components/asus-z790-hero.png",
    70,
    [
      { label: "Socket", value: "LGA 1700", highlight: true },
      { label: "Chipset", value: "Intel Z790" },
      { label: "Formato", value: "ATX" },
      { label: "Memoria", value: "DDR5" },
      { label: "Conectividad", value: "Wi-Fi 6E" },
      { label: "Ranuras RAM", value: "4 x DIMM DDR5 (máx. 192 GB, hasta 7800+ MT/s OC)" },
      { label: "Ranura GPU principal", value: "2 x PCIe 5.0 x16 (x16 o x8/x8)" },
      { label: "Ranuras M.2", value: "5 totales (3 en placa PCIe 4.0 x4 + 2 vía tarjeta ROG Hyper M.2, 1 de ellas PCIe 5.0 x4)" },
      { label: "Puertos SATA", value: "6 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "2 x 8-pin EPS ProCool II" }
    ],
    {
      socket: "LGA 1700",
      chipset: "Intel Z790",
      formFactor: "ATX",
      memoryType: "DDR5",
      memorySlots: 4,
      maxMemoryCapacityGB: 192,
      maxMemorySpeedMTs: 7800,
      pcieX16Version: "5.0",
      m2SlotsTotal: 5,
      m2Gen5Slots: 1,
      sataPorts: 6,
      cpuPowerConnectors: "2x 8-pin EPS"
    },
    "Placa base de gama alta para procesadores Intel compatibles.",
    [
      "Incluye disipadores M.2 integrados en las 3 ranuras de placa; usar SSD NVMe sin disipador de fábrica para evitar interferencias.",
      "Requiere fuente de poder con 2 conectores EPS de 8 pines para máxima estabilidad con Intel Core i9."
    ],
    "ASUS ROG MAXIMUS Z790 HERO"
  ),

  createItem(
    "mb-msi-z790-carbon", "motherboard",
    "MSI MPG Z790 Carbon WiFi",
    "Intel Z790 / ATX",
    "/images/components/msi-z790-carbon.png",
    65,
    [
      { label: "Socket", value: "LGA 1700", highlight: true },
      { label: "Chipset", value: "Intel Z790" },
      { label: "Formato", value: "ATX" },
      { label: "Memoria", value: "DDR5" },
      { label: "Conectividad", value: "Wi-Fi 6E" },
      { label: "Ranuras RAM", value: "4 x DIMM DDR5 (máx. 192 GB, hasta 7600+ MT/s OC)" },
      { label: "Ranura GPU principal", value: "1 x PCIe 5.0 x16" },
      { label: "Ranuras M.2", value: "5 totales (1 x PCIe 5.0 x4 + 4 x PCIe 4.0 x4)" },
      { label: "Puertos SATA", value: "6 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "2 x 8-pin EPS" }
    ],
    {
      socket: "LGA 1700",
      chipset: "Intel Z790",
      formFactor: "ATX",
      memoryType: "DDR5",
      memorySlots: 4,
      maxMemoryCapacityGB: 192,
      maxMemorySpeedMTs: 7600,
      pcieX16Version: "5.0",
      m2SlotsTotal: 5,
      m2Gen5Slots: 1,
      sataPorts: 6,
      cpuPowerConnectors: "2x 8-pin EPS"
    },
    "Placa base Intel con opciones avanzadas de conectividad.",
    [
      "Todas las ranuras M.2 cuentan con disipadores M.2 Shield Frozr de fábrica; se recomienda instalar unidades M.2 sin disipador preinstalado.",
      "Al instalar un SSD en la ranura M.2 PCIe 5.0 (M2_2), la ranura PCIe 5.0 x16 principal pasa a modo x8."
    ],
    "MSI MPG Z790 CARBON WIFI"
  ),

  createItem(
    "mb-gigabyte-z790-aorus", "motherboard",
    "Gigabyte Z790 AORUS Elite AX",
    "Intel Z790 / ATX",
    "/images/components/gigabyte-z790-aorus.png",
    60,
    [
      { label: "Socket", value: "LGA 1700", highlight: true },
      { label: "Chipset", value: "Intel Z790" },
      { label: "Formato", value: "ATX" },
      { label: "Memoria", value: "DDR5" },
      { label: "Conectividad", value: "Wi-Fi 6E" },
      { label: "Ranuras RAM", value: "4 x DIMM DDR5 (máx. 192 GB, hasta 7600 MT/s OC)" },
      { label: "Ranura GPU principal", value: "1 x PCIe 5.0 x16" },
      { label: "Ranuras M.2", value: "4 x PCIe 4.0 x4 (0 ranuras PCIe 5.0)" },
      { label: "Puertos SATA", value: "6 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "2 x 8-pin EPS" }
    ],
    {
      socket: "LGA 1700",
      chipset: "Intel Z790",
      formFactor: "ATX",
      memoryType: "DDR5",
      memorySlots: 4,
      maxMemoryCapacityGB: 192,
      maxMemorySpeedMTs: 7600,
      pcieX16Version: "5.0",
      m2SlotsTotal: 4,
      m2Gen5Slots: 0,
      sataPorts: 6,
      cpuPowerConnectors: "2x 8-pin EPS"
    },
    "Placa base para equipos Intel de alto rendimiento.",
    [
      "Incluye cubiertas térmicas Thermal Guard para las ranuras M.2; usar SSD M.2 sin disipador voluminoso.",
      "Admite exclusivamente memoria DDR5 y procesadores Intel LGA 1700 de 12.ª, 13.ª y 14.ª generación."
    ],
    "GIGABYTE Z790 AORUS ELITE AX (Rev. 1.0/1.1)"
  ),

  createItem(
    "mb-asus-x670e-hero", "motherboard",
    "ASUS ROG Crosshair X670E Hero",
    "AMD X670E / ATX",
    "/images/components/asus-x670e-hero.png",
    75,
    [
      { label: "Socket", value: "AM5", highlight: true },
      { label: "Chipset", value: "AMD X670E" },
      { label: "Formato", value: "ATX" },
      { label: "Memoria", value: "DDR5" },
      { label: "Interfaz", value: "PCIe 5.0" },
      { label: "Ranuras RAM", value: "4 x DIMM DDR5 (máx. 192 GB, hasta 8000+ MT/s OC)" },
      { label: "Ranura GPU principal", value: "2 x PCIe 5.0 x16 (x16 o x8/x8)" },
      { label: "Ranuras M.2", value: "5 totales (2 en placa PCIe 5.0 x4 + 2 en placa PCIe 4.0 x4 + 1 PCIe 5.0 x4 vía tarjeta PCIe 5.0 M.2)" },
      { label: "Puertos SATA", value: "6 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "2 x 8-pin EPS ProCool II" }
    ],
    {
      socket: "AM5",
      chipset: "AMD X670E",
      formFactor: "ATX",
      memoryType: "DDR5",
      memorySlots: 4,
      maxMemoryCapacityGB: 192,
      maxMemorySpeedMTs: 8000,
      pcieX16Version: "5.0",
      m2SlotsTotal: 5,
      m2Gen5Slots: 3,
      sataPorts: 6,
      cpuPowerConnectors: "2x 8-pin EPS"
    },
    "Placa base premium para procesadores AMD Ryzen AM5.",
    [
      "Solo compatible con procesadores AMD Socket AM5 y memoria DDR5.",
      "Todas las ranuras M.2 integradas disponen de disipadores de fábrica; se recomiendan unidades NVMe sin disipador preinstalado."
    ],
    "ASUS ROG CROSSHAIR X670E HERO"
  ),

  createItem(
    "mb-msi-b650-tomahawk", "motherboard",
    "MSI MAG B650 Tomahawk WiFi",
    "AMD B650 / ATX",
    "/images/components/msi-b650-tomahawk.png",
    55,
    [
      { label: "Socket", value: "AM5", highlight: true },
      { label: "Chipset", value: "AMD B650" },
      { label: "Formato", value: "ATX" },
      { label: "Memoria", value: "DDR5" },
      { label: "Conectividad", value: "Wi-Fi 6E" },
      { label: "Ranuras RAM", value: "4 x DIMM DDR5 (máx. 256 GB, hasta 7600+ MT/s OC)" },
      { label: "Ranura GPU principal", value: "1 x PCIe 4.0 x16" },
      { label: "Ranuras M.2", value: "3 x PCIe 4.0 x4 (0 ranuras PCIe 5.0)" },
      { label: "Puertos SATA", value: "6 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "2 x 8-pin EPS" }
    ],
    {
      socket: "AM5",
      chipset: "AMD B650",
      formFactor: "ATX",
      memoryType: "DDR5",
      memorySlots: 4,
      maxMemoryCapacityGB: 256,
      maxMemorySpeedMTs: 7600,
      pcieX16Version: "4.0",
      m2SlotsTotal: 3,
      m2Gen5Slots: 0,
      sataPorts: 6,
      cpuPowerConnectors: "2x 8-pin EPS"
    },
    "Placa base AMD equilibrada para gaming y productividad.",
    [
      "Solo compatible con procesadores AMD Socket AM5 y memoria DDR5.",
      "Las ranuras M2_1 y M2_2 incluyen disipadores M.2 Shield Frozr; la ranura M2_3 comparte ancho de banda con PCI_E2."
    ],
    "MSI MAG B650 TOMAHAWK WIFI"
  ),

  createItem(
    "mb-asus-tuf-b760-plus-d4", "motherboard",
    "ASUS TUF Gaming B760-PLUS WIFI D4",
    "Intel B760 / ATX / DDR4",
    "/images/components/asus-tuf-b760-d4.png",
    50,
    [
      { label: "Socket", value: "LGA 1700", highlight: true },
      { label: "Chipset", value: "Intel B760" },
      { label: "Formato", value: "ATX" },
      { label: "Memoria", value: "DDR4" },
      { label: "Conectividad", value: "Wi-Fi 6" },
      { label: "Ranuras RAM", value: "4 x DIMM DDR4 (máx. 128 GB, hasta 5333 MT/s OC)" },
      { label: "Ranura GPU principal", value: "1 x PCIe 5.0 x16" },
      { label: "Ranuras M.2", value: "3 x PCIe 4.0 x4 (0 ranuras PCIe 5.0)" },
      { label: "Puertos SATA", value: "4 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "1 x 8-pin + 1 x 4-pin EPS" }
    ],
    {
      socket: "LGA 1700",
      chipset: "Intel B760",
      formFactor: "ATX",
      memoryType: "DDR4",
      memorySlots: 4,
      maxMemoryCapacityGB: 128,
      maxMemorySpeedMTs: 5333,
      pcieX16Version: "5.0",
      m2SlotsTotal: 3,
      m2Gen5Slots: 0,
      sataPorts: 4,
      cpuPowerConnectors: "1x 8-pin + 1x 4-pin EPS"
    },
    "Placa base Intel compatible con procesadores LGA 1700 y memoria DDR4.",
    [
      "Admite exclusivamente memoria DDR4; incompatible con módulos DDR5.",
      "Aviso de catálogo: actualmente no existen kits DDR4 en el inventario de 37 componentes, por lo que requiere agregar al menos una RAM DDR4 para completar un ensamble válido."
    ],
    "ASUS TUF GAMING B760-PLUS WIFI D4"
  ),

  createItem(
    "mb-msi-pro-h610m-g-d4", "motherboard",
    "MSI PRO H610M-G DDR4",
    "LGA 1700 / Micro-ATX / DDR4",
    "/images/components/msi-pro-h610m-g-ddr4.png",
    35,
    [
      { label: "Socket", value: "LGA 1700", highlight: true },
      { label: "Chipset", value: "Intel H610" },
      { label: "Formato", value: "Micro-ATX" },
      { label: "Memoria", value: "DDR4" },
      { label: "Ranuras RAM", value: "2 x DIMM DDR4 (máx. 64 GB, hasta 3200 MT/s)" },
      { label: "Ranura GPU principal", value: "1 x PCIe 4.0 x16" },
      { label: "Ranuras M.2", value: "1 x M.2 PCIe 3.0 x4" },
      { label: "Puertos SATA", value: "4 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "1 x 8-pin EPS" }
    ],
    {
      socket: "LGA 1700",
      chipset: "Intel H610",
      formFactor: "Micro-ATX",
      memoryType: "DDR4",
      memorySlots: 2,
      maxMemoryCapacityGB: 64,
      maxMemorySpeedMTs: 3200,
      pcieX16Version: "4.0",
      m2SlotsTotal: 1,
      m2Gen5Slots: 0,
      sataPorts: 4,
      cpuPowerConnectors: "1x 8-pin EPS"
    },
    "Placa base Micro-ATX de entrada para procesadores Intel LGA 1700 con memoria DDR4 y ranura PCIe 4.0 x16.",
    [
      "Compatible solo con memoria DDR4 hasta 3200 MT/s (sin overclock de memoria) y un máximo de 2 módulos.",
      "Recomendada para procesadores de consumo contenido como Intel Core i3-14100 o Core i5-12400F; no recomendada para Core i7/i9 desbloqueados.",
      "Dispone de 1 ranura M.2 PCIe 3.0 x4 (los SSD PCIe 4.0 funcionan con retrocompatibilidad a velocidad Gen3)."
    ],
    "MSI PRO H610M-G DDR4 (7D46-001R)"
  ),

  createItem(
    "mb-gigabyte-b760m-ds3h-d4", "motherboard",
    "GIGABYTE B760M DS3H DDR4",
    "LGA 1700 / Micro-ATX / DDR4",
    "/images/components/gigabyte-b760m-ds3h-ddr4.png",
    40,
    [
      { label: "Socket", value: "LGA 1700", highlight: true },
      { label: "Chipset", value: "Intel B760" },
      { label: "Formato", value: "Micro-ATX" },
      { label: "Memoria", value: "DDR4" },
      { label: "Ranuras RAM", value: "4 x DIMM DDR4 (máx. 128 GB, hasta 5333 MT/s OC)" },
      { label: "Ranura GPU principal", value: "1 x PCIe 4.0 x16" },
      { label: "Ranuras M.2", value: "2 x M.2 PCIe 4.0 x4" },
      { label: "Puertos SATA", value: "4 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "1 x 8-pin EPS" }
    ],
    {
      socket: "LGA 1700",
      chipset: "Intel B760",
      formFactor: "Micro-ATX",
      memoryType: "DDR4",
      memorySlots: 4,
      maxMemoryCapacityGB: 128,
      maxMemorySpeedMTs: 5333,
      pcieX16Version: "4.0",
      m2SlotsTotal: 2,
      m2Gen5Slots: 0,
      sataPorts: 4,
      cpuPowerConnectors: "1x 8-pin EPS"
    },
    "Placa Micro-ATX equilibrada con 4 ranuras DDR4, doble M.2 PCIe 4.0 y conectividad LAN 2.5 GbE.",
    [
      "Soporta perfiles XMP en DDR4 por encima de 3200 MT/s (ideal para kits de 3600 MT/s).",
      "Incluye disipador térmico M.2 Thermal Guard en la ranura principal; compatible con SSD NVMe sin disipador de fábrica."
    ],
    "GIGABYTE B760M DS3H DDR4 (Rev. 1.0)"
  ),

  createItem(
    "mb-asus-prime-a620m-a", "motherboard",
    "ASUS PRIME A620M-A",
    "AM5 / Micro-ATX / DDR5",
    "/images/components/asus-prime-a620m-a.png",
    40,
    [
      { label: "Socket", value: "AM5", highlight: true },
      { label: "Chipset", value: "AMD A620" },
      { label: "Formato", value: "Micro-ATX" },
      { label: "Memoria", value: "DDR5" },
      { label: "Ranuras RAM", value: "4 x DIMM DDR5 (máx. 192 GB, hasta 6400+ MT/s OC)" },
      { label: "Ranura GPU principal", value: "1 x PCIe 4.0 x16" },
      { label: "Ranuras M.2", value: "2 x M.2 PCIe 4.0 x4" },
      { label: "Puertos SATA", value: "4 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "1 x 8-pin EPS" }
    ],
    {
      socket: "AM5",
      chipset: "AMD A620",
      formFactor: "Micro-ATX",
      memoryType: "DDR5",
      memorySlots: 4,
      maxMemoryCapacityGB: 192,
      maxMemorySpeedMTs: 6400,
      pcieX16Version: "4.0",
      m2SlotsTotal: 2,
      m2Gen5Slots: 0,
      sataPorts: 4,
      cpuPowerConnectors: "1x 8-pin EPS"
    },
    "Placa base Micro-ATX de acceso a la plataforma AMD AM5 con 4 ranuras DDR5 y dos puertos M.2 PCIe 4.0.",
    [
      "Exclusiva para procesadores AMD AM5 y memoria DDR5; admite perfiles AMD EXPO hasta 6400 MT/s.",
      "Óptima para CPUs AM5 de 65 W TDP (Ryzen 5 7500F, Ryzen 5 7600); no admite overclock manual de CPU."
    ],
    "ASUS PRIME A620M-A-CSM (90MB1EY0-M0EAYC)"
  ),

  createItem(
    "mb-msi-pro-b650m-a-wifi", "motherboard",
    "MSI PRO B650M-A WIFI",
    "AM5 / Micro-ATX / DDR5 / Wi-Fi 6E",
    "/images/components/msi-pro-b650m-a-wifi.png",
    45,
    [
      { label: "Socket", value: "AM5", highlight: true },
      { label: "Chipset", value: "AMD B650" },
      { label: "Formato", value: "Micro-ATX" },
      { label: "Memoria", value: "DDR5" },
      { label: "Ranuras RAM", value: "4 x DIMM DDR5 (máx. 256 GB, hasta 7200+ MT/s OC)" },
      { label: "Ranura GPU principal", value: "1 x PCIe 4.0 x16" },
      { label: "Ranuras M.2", value: "2 x M.2 PCIe 4.0 x4" },
      { label: "Puertos SATA", value: "4 x SATA 6 Gb/s" },
      { label: "Alimentación CPU", value: "1 x 8-pin EPS" }
    ],
    {
      socket: "AM5",
      chipset: "AMD B650",
      formFactor: "Micro-ATX",
      memoryType: "DDR5",
      memorySlots: 4,
      maxMemoryCapacityGB: 256,
      maxMemorySpeedMTs: 7200,
      pcieX16Version: "4.0",
      m2SlotsTotal: 2,
      m2Gen5Slots: 0,
      sataPorts: 4,
      cpuPowerConnectors: "1x 8-pin EPS"
    },
    "Placa Micro-ATX de gama media para AMD AM5 con VRM robusto, Wi-Fi 6E integrado y disipadores M.2 Shield Frozr.",
    [
      "Compatible con toda la línea AMD Ryzen serie 7000 en socket AM5 y memorias DDR5.",
      "Las 2 ranuras M.2 incluyen disipadores M.2 Shield Frozr de fábrica; utilizar SSD NVMe sin disipador voluminoso."
    ],
    "MSI PRO B650M-A WIFI (7D77-001R)"
  ),


  // ==========================================
  // 5. FUENTES DE PODER
  // ==========================================

  createItem(
    "psu-corsair-rm1000x", "psu",
    "Corsair RM1000x",
    "1000W / 80 PLUS Gold",
    "/images/components/corsair-rm1000x.png",
    0,
    [
      { label: "Potencia", value: "1000 W", highlight: true },
      { label: "Certificación", value: "80 PLUS Gold" },
      { label: "Formato", value: "ATX" },
      { label: "Cableado", value: "Modular" },
      { label: "Refrigeración", value: "Ventilador" },
      { label: "Estándar ATX", value: "ATX 3.1 / PCIe 5.1" },
      { label: "Conector GPU 16-pin", value: "1 x 12V-2x6 nativo (600 W)" },
      { label: "Conectores PCIe 8-pin", value: "4 x PCIe 6+2 pin" },
      { label: "Conectores CPU EPS", value: "2 x EPS 8-pin (4+4)" },
      { label: "Conectores SATA", value: "12 x SATA" },
      { label: "Largo físico", value: "160 mm" }
    ],
    {
      capacityWatts: 1000,
      formFactor: "ATX",
      lengthMm: 160,
      atxStandard: "ATX 3.1",
      hasNative12Vhpwr: true,
      pcie8PinCount: 4,
      eps8PinCpuCount: 2,
      sataPowerCount: 12
    },
    "Fuente de alimentación para equipos de alto rendimiento.",
    [
      "Incluye cable nativo 12V-2x6 (compatible con 12VHPWR) de 600 W para GPUs RTX 4000 sin adaptadores.",
      "Largo estándar de 160 mm compatible con la gran mayoría de gabinetes ATX."
    ],
    "Corsair RM1000x ATX 3.1 (2024, CP-9020271)"
  ),

  createItem(
    "psu-seasonic-prime-1300", "psu",
    "Seasonic PRIME TX-1300",
    "1300W / 80 PLUS Titanium",
    "/images/components/seasonic-prime-tx.png",
    0,
    [
      { label: "Potencia", value: "1300 W", highlight: true },
      { label: "Certificación", value: "80 PLUS Titanium" },
      { label: "Formato", value: "ATX" },
      { label: "Cableado", value: "Modular" },
      { label: "Ventilador", value: "135 mm" },
      { label: "Estándar ATX", value: "ATX 3.0 / PCIe 5.0" },
      { label: "Conector GPU 16-pin", value: "1 x 12VHPWR / 12V-2x6 nativo (600 W)" },
      { label: "Conectores PCIe 8-pin", value: "6 x PCIe 6+2 pin" },
      { label: "Conectores CPU EPS", value: "3 x EPS 8-pin (4+4)" },
      { label: "Conectores SATA", value: "14 x SATA" },
      { label: "Largo físico", value: "210 mm" }
    ],
    {
      capacityWatts: 1300,
      formFactor: "ATX",
      lengthMm: 210,
      atxStandard: "ATX 3.0",
      hasNative12Vhpwr: true,
      pcie8PinCount: 6,
      eps8PinCpuCount: 3,
      sataPowerCount: 14
    },
    "Fuente de alimentación premium para configuraciones exigentes.",
    [
      "Chasis extralargo de 210 mm: requiere gabinete amplio (Full-Tower o Mid-Tower con soporte explícito para PSU de 210 mm+).",
      "Capacidad sobrada para configuraciones entusiastas con Core i9-14900KS y RTX 4090."
    ],
    "Seasonic PRIME TX-1300 ATX 3.0"
  ),

  createItem(
    "psu-corsair-rm850x", "psu",
    "Corsair RM850x",
    "850W / 80 PLUS Gold",
    "/images/components/corsair-rm850x.png",
    0,
    [
      { label: "Potencia", value: "850 W", highlight: true },
      { label: "Certificación", value: "80 PLUS Gold" },
      { label: "Formato", value: "ATX" },
      { label: "Cableado", value: "Modular" },
      { label: "Ventilador", value: "135 mm" },
      { label: "Estándar ATX", value: "ATX 3.1 / PCIe 5.1" },
      { label: "Conector GPU 16-pin", value: "1 x 12V-2x6 nativo (600 W)" },
      { label: "Conectores PCIe 8-pin", value: "3 x PCIe 6+2 pin" },
      { label: "Conectores CPU EPS", value: "2 x EPS 8-pin (4+4)" },
      { label: "Conectores SATA", value: "8 x SATA" },
      { label: "Largo físico", value: "160 mm" }
    ],
    {
      capacityWatts: 850,
      formFactor: "ATX",
      lengthMm: 160,
      atxStandard: "ATX 3.1",
      hasNative12Vhpwr: true,
      pcie8PinCount: 3,
      eps8PinCpuCount: 2,
      sataPowerCount: 8
    },
    "Fuente modular para equipos gaming de alto rendimiento.",
    [
      "Apta para RTX 4080 SUPER, RX 7900 XTX y RTX 4090 (cumple el mínimo oficial de 850 W con conector 12V-2x6 nativo).",
      "Largo de 160 mm y cableado modular Type-4."
    ],
    "Corsair RM850x ATX 3.1 (2024, CP-9020270)"
  ),

  createItem(
    "psu-msi-mpg-a1000g", "psu",
    "MSI MPG A1000G",
    "1000W / 80 PLUS Gold",
    "/images/components/msi-a1000g.png",
    0,
    [
      { label: "Potencia", value: "1000 W", highlight: true },
      { label: "Certificación", value: "80 PLUS Gold" },
      { label: "Formato", value: "ATX" },
      { label: "Cableado", value: "Modular" },
      { label: "Estándar ATX", value: "ATX 3.0 / PCIe 5.0" },
      { label: "Conector GPU 16-pin", value: "1 x 12VHPWR nativo (600 W)" },
      { label: "Conectores PCIe 8-pin", value: "6 x PCIe 6+2 pin" },
      { label: "Conectores CPU EPS", value: "2 x EPS 8-pin (4+4)" },
      { label: "Conectores SATA", value: "12 x SATA" },
      { label: "Largo físico", value: "150 mm (formato compacto)" }
    ],
    {
      capacityWatts: 1000,
      formFactor: "ATX",
      lengthMm: 150,
      atxStandard: "ATX 3.0",
      hasNative12Vhpwr: true,
      pcie8PinCount: 6,
      eps8PinCpuCount: 2,
      sataPowerCount: 12
    },
    "Fuente de alimentación modular para configuraciones avanzadas.",
    [
      "Edición PCIE5 con puerto 12VHPWR nativo de 600 W integrado en la fuente.",
      "Su longitud compacta de 150 mm facilita la gestión de cables en gabinetes Mid-Tower."
    ],
    "MSI MPG A1000G PCIE5 (ATX 3.0)"
  ),

  createItem(
    "psu-bequiet-dark-power-13", "psu",
    "be quiet! Dark Power 13",
    "1000W / 80 PLUS Titanium",
    "/images/components/bequiet-dark-power-13.png",
    0,
    [
      { label: "Potencia", value: "1000 W", highlight: true },
      { label: "Certificación", value: "80 PLUS Titanium" },
      { label: "Formato", value: "ATX" },
      { label: "Cableado", value: "Modular" },
      { label: "Ventilador", value: "135 mm" },
      { label: "Estándar ATX", value: "ATX 3.0 / PCIe 5.0" },
      { label: "Conector GPU 16-pin", value: "1 x 12VHPWR nativo (600 W)" },
      { label: "Conectores PCIe 8-pin", value: "4 x PCIe 6+2 pin" },
      { label: "Conectores CPU EPS", value: "2 x EPS (1x 8-pin P8 + 1x 4+4-pin)" },
      { label: "Conectores SATA", value: "13 x SATA" },
      { label: "Largo físico", value: "175 mm" }
    ],
    {
      capacityWatts: 1000,
      formFactor: "ATX",
      lengthMm: 175,
      atxStandard: "ATX 3.0",
      hasNative12Vhpwr: true,
      pcie8PinCount: 4,
      eps8PinCpuCount: 2,
      sataPowerCount: 13
    },
    "Fuente premium orientada a equipos de alto rendimiento.",
    [
      "Longitud de 175 mm: confirmar espacio en el compartimento de fuente del gabinete si se instalan discos duros inferiores.",
      "Certificación 80 PLUS Titanium con soporte nativo para tarjetas gráficas 12VHPWR de hasta 600 W."
    ],
    "be quiet! Dark Power 13 1000W (BN335, ATX 3.0)"
  ),

  createItem(
    "psu-corsair-rm650x", "psu",
    "Corsair RM650x",
    "650W / 80 PLUS Gold",
    "/images/components/corsair-rm650x.png",
    0,
    [
      { label: "Potencia", value: "650 W", highlight: true },
      { label: "Certificación", value: "80 PLUS Gold" },
      { label: "Formato", value: "ATX" },
      { label: "Cableado", value: "Modular" },
      { label: "Ventilador", value: "135 mm" },
      { label: "Estándar ATX", value: "ATX 2.4" },
      { label: "Conector GPU 16-pin", value: "No (requiere adaptador PCIe 8-pin)" },
      { label: "Conectores PCIe 8-pin", value: "4 x PCIe 6+2 pin" },
      { label: "Conectores CPU EPS", value: "2 x EPS 8-pin (4+4)" },
      { label: "Conectores SATA", value: "7 x SATA" },
      { label: "Largo físico", value: "160 mm" }
    ],
    {
      capacityWatts: 650,
      formFactor: "ATX",
      lengthMm: 160,
      atxStandard: "ATX 2.x",
      hasNative12Vhpwr: false,
      pcie8PinCount: 4,
      eps8PinCpuCount: 2,
      sataPowerCount: 7
    },
    "Fuente de alimentación de 650 W para configuraciones gaming y equipos de rendimiento medio-alto.",
    [
      "No incluye cable 12VHPWR nativo; para GPUs como la RTX 4070 SUPER debe utilizarse el adaptador de 2x 8-pin incluido con la gráfica.",
      "Capacidad de 650 W insuficiente para GPUs de gama alta (RX 7800 XT requiere 700 W, RTX 4080 SUPER 750 W, RX 7900 XTX 800 W, RTX 4090 850 W)."
    ],
    "Corsair RM650x (2021, CP-9020198, ATX 2.4)"
  ),

  createItem(
    "psu-evga-500-br", "psu",
    "EVGA 500 BR 500W",
    "500 W / 80 PLUS Bronze / ATX 2.x",
    "/images/components/evga-500-br.png",
    0,
    [
      { label: "Potencia", value: "500 W", highlight: true },
      { label: "Certificación", value: "80 PLUS Bronze" },
      { label: "Estándar ATX", value: "ATX 2.x (ATX12V v2.4)" },
      { label: "Conector GPU 16-pin", value: "No" },
      { label: "Conectores PCIe 8-pin", value: "2 x PCIe 6+2 pin" },
      { label: "Conectores CPU EPS", value: "1 x EPS 8-pin (4+4)" },
      { label: "Conectores SATA", value: "6 x SATA" },
      { label: "Largo físico", value: "140 mm" }
    ],
    {
      capacityWatts: 500,
      formFactor: "ATX",
      lengthMm: 140,
      atxStandard: "ATX 2.x",
      hasNative12Vhpwr: false,
      pcie8PinCount: 2,
      eps8PinCpuCount: 1,
      sataPowerCount: 6
    },
    "Fuente de poder ATX compacta de 500 W con certificación 80 PLUS Bronze para equipos de entrada.",
    [
      "Adecuada para sistemas de gama entrada con GPU RX 6600 (500 W recomendados) o sin GPU dedicada.",
      "Solo incluye 1 conector EPS CPU de 8 pines y no dispone de conector 12VHPWR nativo."
    ],
    "EVGA 500 BR 80+ Bronze 500W (100-BR-0500-K1)"
  ),

  createItem(
    "psu-msi-mag-a550bn", "psu",
    "MSI MAG A550BN 550W",
    "550 W / 80 PLUS Bronze / ATX 2.x",
    "/images/components/msi-mag-a550bn.png",
    0,
    [
      { label: "Potencia", value: "550 W", highlight: true },
      { label: "Certificación", value: "80 PLUS Bronze" },
      { label: "Estándar ATX", value: "ATX 2.x (ATX12V v2.4)" },
      { label: "Conector GPU 16-pin", value: "No" },
      { label: "Conectores PCIe 8-pin", value: "2 x PCIe 6+2 pin" },
      { label: "Conectores CPU EPS", value: "1 x EPS 8-pin (4+4)" },
      { label: "Conectores SATA", value: "5 x SATA" },
      { label: "Largo físico", value: "140 mm" }
    ],
    {
      capacityWatts: 550,
      formFactor: "ATX",
      lengthMm: 140,
      atxStandard: "ATX 2.x",
      hasNative12Vhpwr: false,
      pcie8PinCount: 2,
      eps8PinCpuCount: 1,
      sataPowerCount: 5
    },
    "Fuente de 550 W con arquitectura DC-DC y chasis compacto de 140 mm para ensambles gaming de gama entrada-media.",
    [
      "Cumple con la potencia mínima recomendada para RX 6600, RX 7600, RTX 4060 y RTX 4060 Ti 8GB.",
      "Su largo compacto de 140 mm facilita la instalación en gabinetes Micro-ATX como Q300L V2 y ASUS Prime AP201."
    ],
    "MSI MAG A550BN 550W 80+ Bronze (306-7ZP2A11-CE0)"
  ),

  createItem(
    "psu-msi-mag-a750gl-pcie5", "psu",
    "MSI MAG A750GL PCIE5 750W",
    "750 W / 80 PLUS Gold / ATX 3.0",
    "/images/components/msi-mag-a750gl-pcie5.png",
    0,
    [
      { label: "Potencia", value: "750 W", highlight: true },
      { label: "Certificación", value: "80 PLUS Gold" },
      { label: "Estándar ATX", value: "ATX 3.0 / PCIe 5.0" },
      { label: "Conector GPU 16-pin", value: "1 x 12VHPWR nativo (450 W)" },
      { label: "Conectores PCIe 8-pin", value: "3 x PCIe 6+2 pin" },
      { label: "Conectores CPU EPS", value: "2 x EPS 8-pin (4+4)" },
      { label: "Conectores SATA", value: "8 x SATA" },
      { label: "Largo físico", value: "140 mm" }
    ],
    {
      capacityWatts: 750,
      formFactor: "ATX",
      lengthMm: 140,
      atxStandard: "ATX 3.0",
      hasNative12Vhpwr: true,
      pcie8PinCount: 3,
      eps8PinCpuCount: 2,
      sataPowerCount: 8
    },
    "Fuente totalmente modular de 750 W con estándar ATX 3.0, cable nativo 12VHPWR y cuerpo ultracompacto de 140 mm.",
    [
      "Compatible de forma nativa con GPUs RTX 4070 SUPER y RTX 4080 SUPER gracias a su conector 12VHPWR de 450 W, además de RX 7800 XT y toda la gama media.",
      "Incluye 2 conectores EPS de 8 pines y formato compacto de 140 mm compatible con todos los gabinetes del catálogo."
    ],
    "MSI MAG A750GL PCIE5 750W 80+ Gold Modular (306-7ZP8B11-CE0)"
  ),


  // ==========================================
  // 6. ALMACENAMIENTO
  // ==========================================

  createItem(
    "storage-samsung-990-pro", "storage",
    "Samsung 990 PRO 2TB",
    "NVMe SSD / PCIe 4.0",
    "/images/components/samsung-990-pro.png",
    6,
    [
      { label: "Capacidad", value: "2 TB", highlight: true },
      { label: "Interfaz", value: "PCIe 4.0 x4" },
      { label: "Formato", value: "M.2 2280" },
      { label: "Lectura", value: "Hasta 7450 MB/s" },
      { label: "Escritura", value: "Hasta 6900 MB/s" },
      { label: "Disipador de fábrica", value: "No (etiqueta térmica plana)" }
    ],
    {
      storageType: "NVMe",
      interface: "PCIe 4.0 x4 NVMe 2.0",
      formFactor: "M.2 2280",
      capacityGB: 2000,
      includesHeatsink: false
    },
    "SSD NVMe de alto rendimiento para aplicaciones y videojuegos.",
    [
      "Sin disipador voluminoso de fábrica: totalmente compatible con los disipadores M.2 integrados en las placas base del catálogo.",
      "Se recomienda instalarlo bajo el disipador M.2 de la placa base para mantener temperaturas óptimas bajo carga sostenida."
    ],
    "Samsung 990 PRO 2TB sin disipador (MZ-V9P2T0B/AM)"
  ),

  createItem(
    "storage-wd-black-sn850x", "storage",
    "WD Black SN850X 2TB",
    "NVMe SSD / PCIe 4.0",
    "/images/components/wd-black-sn850x.png",
    7,
    [
      { label: "Capacidad", value: "2 TB", highlight: true },
      { label: "Interfaz", value: "PCIe 4.0 x4" },
      { label: "Formato", value: "M.2 2280" },
      { label: "Lectura", value: "Hasta 7300 MB/s" },
      { label: "Escritura", value: "Hasta 6600 MB/s" },
      { label: "Disipador de fábrica", value: "No" }
    ],
    {
      storageType: "NVMe",
      interface: "PCIe 4.0 x4 NVMe 1.4",
      formFactor: "M.2 2280",
      capacityGB: 2000,
      includesHeatsink: false
    },
    "Unidad SSD rápida orientada a gaming y productividad.",
    [
      "Versión estándar sin disipador: encaja sin colisión bajo los escudos térmicos M.2 de cualquier placa base ATX del catálogo."
    ],
    "WD_BLACK SN850X 2TB sin disipador (WDS200T2X0E)"
  ),

  createItem(
    "storage-crucial-t500", "storage",
    "Crucial T500 2TB",
    "NVMe SSD / PCIe 4.0",
    "/images/components/crucial-t500.png",
    6,
    [
      { label: "Capacidad", value: "2 TB", highlight: true },
      { label: "Interfaz", value: "PCIe 4.0 x4" },
      { label: "Formato", value: "M.2 2280" },
      { label: "Lectura", value: "Hasta 7400 MB/s" },
      { label: "Escritura", value: "Hasta 7000 MB/s" },
      { label: "Disipador de fábrica", value: "No" }
    ],
    {
      storageType: "NVMe",
      interface: "PCIe 4.0 x4 NVMe 2.0",
      formFactor: "M.2 2280",
      capacityGB: 2000,
      includesHeatsink: false
    },
    "SSD de alta velocidad para sistemas modernos.",
    [
      "Versión sin disipador de fábrica, diseñada para aprovechar los disipadores M.2 incluidos en la placa base sin problemas de altura."
    ],
    "Crucial T500 2TB sin disipador (CT2000T500SSD8)"
  ),

  createItem(
    "storage-kingston-kc3000", "storage",
    "Kingston KC3000 2TB",
    "NVMe SSD / PCIe 4.0",
    "/images/components/kingston-kc3000.png",
    7,
    [
      { label: "Capacidad", value: "2 TB", highlight: true },
      { label: "Interfaz", value: "PCIe 4.0 x4" },
      { label: "Formato", value: "M.2 2280" },
      { label: "Lectura", value: "Hasta 7000 MB/s" },
      { label: "Escritura", value: "Hasta 7000 MB/s" },
      { label: "Disipador de fábrica", value: "No (lámina ultradelgada de aluminio-grafeno, perfil bajo)" }
    ],
    {
      storageType: "NVMe",
      interface: "PCIe 4.0 x4 NVMe 1.4",
      formFactor: "M.2 2280",
      capacityGB: 2048,
      includesHeatsink: false
    },
    "SSD NVMe para almacenamiento de alto rendimiento.",
    [
      "Incorpora una lámina térmica plana de grafeno y aluminio que no añade grosor significativo; es compatible con los disipadores M.2 de placa base sin necesidad de retirarla."
    ],
    "Kingston KC3000 2TB (SKC3000D/2048G)"
  ),

  createItem(
    "storage-samsung-870-evo", "storage",
    "Samsung 870 EVO 2TB",
    "SSD SATA III / 2.5 pulgadas",
    "/images/components/samsung-870-evo.png",
    4,
    [
      { label: "Capacidad", value: "2 TB", highlight: true },
      { label: "Interfaz", value: "SATA III 6 Gb/s" },
      { label: "Formato", value: "2.5 pulgadas" },
      { label: "Lectura", value: "Hasta 560 MB/s" },
      { label: "Escritura", value: "Hasta 530 MB/s" },
      { label: "Disipador de fábrica", value: "No aplica (carcasa 2.5\" de aluminio)" }
    ],
    {
      storageType: "SATA",
      interface: "SATA III 6 Gb/s",
      formFactor: "2.5\"",
      capacityGB: 2000,
      includesHeatsink: false
    },
    "SSD SATA para almacenamiento y actualización de equipos.",
    [
      "Requiere un puerto SATA libre en la placa base, un cable de datos SATA y un conector de alimentación SATA de la fuente de poder."
    ],
    "Samsung 870 EVO 2TB SATA III 2.5\" (MZ-77E2T0B/AM)"
  ),

  createItem(
    "storage-teamgroup-mp33-256gb", "storage",
    "TEAMGROUP MP33 256GB NVMe",
    "256 GB / M.2 2280 / PCIe 3.0",
    "/images/components/teamgroup-mp33-256gb.png",
    4,
    [
      { label: "Capacidad", value: "256 GB", highlight: true },
      { label: "Formato", value: "M.2 2280" },
      { label: "Interfaz", value: "PCIe 3.0 x4 NVMe 1.3" },
      { label: "Lectura / Escritura", value: "Hasta 1600 MB/s / 1000 MB/s" },
      { label: "Disipador de fábrica", value: "No" }
    ],
    {
      storageType: "NVMe",
      interface: "PCIe 3.0 x4 NVMe 1.3",
      formFactor: "M.2 2280",
      capacityGB: 256,
      includesHeatsink: false
    },
    "Unidad NVMe económica de 256 GB pensada para sistema operativo y aplicaciones esenciales en PCs de entrada.",
    [
      "Sin disipador preinstalado: encaja en cualquier ranura M.2 2280 PCIe 3.0, 4.0 o 5.0 sin colisión con escudos térmicos de placa base."
    ],
    "TEAMGROUP MP33 256GB M.2 PCIe 3.0 x4 (TM8FP6256G0C101)"
  ),

  createItem(
    "storage-wd-blue-sn580-500gb", "storage",
    "WD Blue SN580 500GB NVMe",
    "500 GB / M.2 2280 / PCIe 4.0",
    "/images/components/wd-blue-sn580-500gb.png",
    5,
    [
      { label: "Capacidad", value: "500 GB", highlight: true },
      { label: "Formato", value: "M.2 2280" },
      { label: "Interfaz", value: "PCIe 4.0 x4 NVMe 1.4" },
      { label: "Lectura / Escritura", value: "Hasta 4000 MB/s / 3600 MB/s" },
      { label: "Disipador de fábrica", value: "No" }
    ],
    {
      storageType: "NVMe",
      interface: "PCIe 4.0 x4 NVMe 1.4",
      formFactor: "M.2 2280",
      capacityGB: 500,
      includesHeatsink: false
    },
    "SSD NVMe PCIe 4.0 de 500 GB con bajo consumo y perfil plano para equipos equilibrados de gama media.",
    [
      "Diseño de una sola cara sin disipador de fábrica; compatible con todos los disipadores M.2 integrados de placa base.",
      "Retrocompatible con ranuras M.2 PCIe 3.0 x4 (como en MSI PRO H610M-G DDR4) operando a velocidad Gen3."
    ],
    "Western Digital WD Blue SN580 500GB (WDS500G3B0E)"
  ),

  createItem(
    "storage-crucial-p3-plus-1tb", "storage",
    "Crucial P3 Plus 1TB NVMe",
    "1 TB / M.2 2280 / PCIe 4.0",
    "/images/components/crucial-p3-plus-1tb.png",
    5,
    [
      { label: "Capacidad", value: "1 TB (1000 GB)", highlight: true },
      { label: "Formato", value: "M.2 2280" },
      { label: "Interfaz", value: "PCIe 4.0 x4 NVMe 1.4" },
      { label: "Lectura / Escritura", value: "Hasta 5000 MB/s / 3600 MB/s" },
      { label: "Disipador de fábrica", value: "No" }
    ],
    {
      storageType: "NVMe",
      interface: "PCIe 4.0 x4 NVMe 1.4",
      formFactor: "M.2 2280",
      capacityGB: 1000,
      includesHeatsink: false
    },
    "SSD NVMe PCIe 4.0 de 1 TB con velocidad de hasta 5000 MB/s para bibliotecas de juegos y productividad.",
    [
      "Sin disipador de fábrica: totalmente compatible con ranuras M.2 que incluyen cubierta térmica en la placa base."
    ],
    "Crucial P3 Plus 1TB PCIe 4.0 NVMe M.2 (CT1000P3PSSD8)"
  ),

  createItem(
    "storage-kingston-kc600-512gb", "storage",
    "Kingston KC600 512GB SATA",
    "512 GB / 2.5\" / SATA III",
    "/images/components/kingston-kc600-512gb.png",
    3,
    [
      { label: "Capacidad", value: "512 GB", highlight: true },
      { label: "Formato", value: "2.5 pulgadas (7 mm de grosor)" },
      { label: "Interfaz", value: "SATA III 6 Gb/s" },
      { label: "Lectura / Escritura", value: "Hasta 550 MB/s / 520 MB/s" },
      { label: "Disipador de fábrica", value: "No (carcasa estándar 2.5\")" }
    ],
    {
      storageType: "SATA",
      interface: "SATA III 6 Gb/s",
      formFactor: "2.5\"",
      capacityGB: 512,
      includesHeatsink: false
    },
    "Unidad SSD SATA III de 2.5 pulgadas con cifrado por hardware y caché DRAM para almacenamiento confiable.",
    [
      "Requiere una bahía de 2.5\" disponible en el gabinete, 1 puerto SATA libre en la placa base y 1 conector SATA de la PSU."
    ],
    "Kingston KC600 512GB 2.5\" SATA III (SKC600/512G)"
  ),


  // ==========================================
  // 7. REFRIGERACIÓN
  // ==========================================

  createItem(
    "cooler-corsair-h150i", "cooler",
    "Corsair iCUE H150i ELITE",
    "Refrigeración líquida AIO / 360 mm",
    "/images/components/corsair-h150i.png",
    15,
    [
      { label: "Tipo", value: "Líquida AIO", highlight: true },
      { label: "Radiador", value: "360 mm" },
      { label: "Ventiladores", value: "3 x 120 mm" },
      { label: "Iluminación", value: "RGB" },
      { label: "Sockets compatibles", value: "Intel LGA 1700, 1200, 115x, 2066 / AMD AM5, AM4, sTRX4, sTR4" },
      { label: "Grosor del radiador", value: "27 mm (52 mm totales con ventiladores de 25 mm)" },
      { label: "Capacidad térmica máxima", value: "300 W" },
      { label: "Requisitos adicionales", value: "1 conector SATA de PSU y 1 cabezal USB 2.0 interno (Commander CORE)" }
    ],
    {
      coolingType: "AIO",
      supportedSockets: ["LGA 1700","LGA 1200","LGA 115x","LGA 2066","AM5","AM4","sTRX4","sTR4"],
      radiatorSizeMm: 360,
      radiatorThicknessMm: 27,
      heightMm: null,
      ramClearanceMm: null,
      maxTdpSupportWatts: 300
    },
    "Sistema de refrigeración líquida para procesadores de alto rendimiento.",
    [
      "Sin restricciones de altura de RAM gracias al bloque compacto de bomba.",
      "Requiere soporte de radiador de 360 mm en el gabinete (397 x 120 x 27 mm sin ventiladores)."
    ],
    "Corsair iCUE H150i ELITE CAPELLIX XT 360mm (CW-9060070-WW)"
  ),

  createItem(
    "cooler-nzxt-kraken-360", "cooler",
    "NZXT Kraken 360",
    "Refrigeración líquida AIO / 360 mm",
    "/images/components/nzxt-kraken-360.png",
    15,
    [
      { label: "Tipo", value: "Líquida AIO", highlight: true },
      { label: "Radiador", value: "360 mm" },
      { label: "Ventiladores", value: "3 x 120 mm" },
      { label: "Pantalla", value: "LCD según versión" },
      { label: "Sockets compatibles", value: "Intel LGA 1700, 1200, 115x / AMD AM5, AM4, sTRX4, TR4" },
      { label: "Grosor del radiador", value: "27 mm (53 mm totales con ventiladores F120P de 26 mm)" },
      { label: "Capacidad térmica máxima", value: "300 W" },
      { label: "Requisitos adicionales", value: "1 conector SATA de PSU y 1 cabezal USB 2.0 interno" }
    ],
    {
      coolingType: "AIO",
      supportedSockets: ["LGA 1700","LGA 1200","LGA 115x","AM5","AM4","sTRX4","TR4"],
      radiatorSizeMm: 360,
      radiatorThicknessMm: 27,
      heightMm: null,
      ramClearanceMm: null,
      maxTdpSupportWatts: 300
    },
    "Refrigeración líquida con diseño orientado a equipos de alto rendimiento.",
    [
      "Sin interferencia con módulos de RAM altos como Corsair Dominator Titanium.",
      "Requiere gabinete compatible con radiador de 360 mm (394 x 121 x 27 mm sin ventiladores)."
    ],
    "NZXT Kraken 360 (RL-KN360-B1)"
  ),

  createItem(
    "cooler-noctua-nh-d15", "cooler",
    "Noctua NH-D15",
    "Refrigeración por aire / Doble torre",
    "/images/components/noctua-nh-d15.png",
    4,
    [
      { label: "Tipo", value: "Aire", highlight: true },
      { label: "Ventiladores", value: "2 x 140 mm" },
      { label: "Disipador", value: "Doble torre" },
      { label: "Sockets compatibles", value: "Intel LGA 1700, 1851, 1200, 115x / AMD AM5, AM4" },
      { label: "Altura total", value: "165 mm" },
      { label: "Holgura para RAM", value: "32 mm (doble ventilador) / 64 mm (un solo ventilador)" },
      { label: "Capacidad térmica máxima", value: "220 W sostenidos (NSPR 183)" }
    ],
    {
      coolingType: "Air",
      supportedSockets: ["LGA 1700","LGA 1851","LGA 1200","LGA 115x","AM5","AM4"],
      radiatorSizeMm: null,
      radiatorThicknessMm: null,
      heightMm: 165,
      ramClearanceMm: 32,
      maxTdpSupportWatts: 220
    },
    "Disipador de aire de alto rendimiento para procesadores exigentes.",
    [
      "En modo estándar de doble ventilador, la holgura de RAM es de 32 mm; módulos de 33-42 mm obligan a subir el ventilador frontal (aumentando la altura total por encima de 165 mm).",
      "Con módulos de 57 mm (Corsair Dominator Titanium) debe usarse en configuración de un solo ventilador central (holgura de 64 mm)."
    ],
    "Noctua NH-D15 (revisión con montaje SecuFirm2 LGA 1700 / AM5)"
  ),

  createItem(
    "cooler-deepcool-ak620", "cooler",
    "DeepCool AK620",
    "Refrigeración por aire / Doble torre",
    "/images/components/deepcool-ak620.png",
    5,
    [
      { label: "Tipo", value: "Aire", highlight: true },
      { label: "Ventiladores", value: "2 x 120 mm" },
      { label: "Disipador", value: "Doble torre" },
      { label: "Sockets compatibles", value: "Intel LGA 1700, 1200, 115x, 2066, 2011 / AMD AM5, AM4" },
      { label: "Altura total", value: "160 mm" },
      { label: "Holgura para RAM", value: "43 mm (doble ventilador) / 59 mm (un solo ventilador)" },
      { label: "Capacidad térmica máxima", value: "260 W TDP" }
    ],
    {
      coolingType: "Air",
      supportedSockets: ["LGA 1700","LGA 1200","LGA 115x","LGA 2066","LGA 2011","AM5","AM4"],
      radiatorSizeMm: null,
      radiatorThicknessMm: null,
      heightMm: 160,
      ramClearanceMm: 43,
      maxTdpSupportWatts: 260
    },
    "Disipador de aire de doble torre para equipos de alto rendimiento.",
    [
      "Su holgura de 43 mm permite instalar sin elevar el ventilador módulos como Ripjaws S5 (33 mm), Vengeance (35 mm), Fury Beast (35 mm) y Trident Z5 RGB (42 mm).",
      "Incompatible en modo doble ventilador con Corsair Dominator Titanium (57 mm) sin recolocar o retirar el ventilador frontal."
    ],
    "DeepCool AK620 (R-AK620-BKNNMT-G)"
  ),

  createItem(
    "cooler-arctic-liquid-freezer-iii", "cooler",
    "Arctic Liquid Freezer III 360",
    "Refrigeración líquida AIO / 360 mm",
    "/images/components/arctic-liquid-freezer-iii.png",
    12,
    [
      { label: "Tipo", value: "Líquida AIO", highlight: true },
      { label: "Radiador", value: "360 mm" },
      { label: "Ventiladores", value: "3 x 120 mm" },
      { label: "Bomba", value: "Integrada" },
      { label: "Sockets compatibles", value: "Intel LGA 1700, 1851 (con Contact Frame incluido) / AMD AM5, AM4" },
      { label: "Grosor del radiador", value: "38 mm (63 mm totales con ventiladores P12 de 25 mm)" },
      { label: "Capacidad térmica máxima", value: "350 W" },
      { label: "Dimensiones del radiador", value: "398 x 120 x 38 mm" }
    ],
    {
      coolingType: "AIO",
      supportedSockets: ["LGA 1700","LGA 1851","AM5","AM4"],
      radiatorSizeMm: 360,
      radiatorThicknessMm: 38,
      heightMm: null,
      ramClearanceMm: null,
      maxTdpSupportWatts: 350
    },
    "Refrigeración líquida diseñada para ofrecer una elevada capacidad de disipación.",
    [
      "Radiador extragrueso de 38 mm (63 mm con ventiladores): verificar holgura superior del gabinete respecto a los disipadores VRM y módulos de RAM altos.",
      "Incluye marco de contacto (Contact Frame) para Intel LGA 1700/1851 y ventilador VRM integrado en el bloque de bomba."
    ],
    "ARCTIC Liquid Freezer III 360 (ACFRE00136A)"
  ),

  createItem(
    "cooler-thermalright-assassin-x-120", "cooler",
    "Thermalright Assassin X 120 Refined SE",
    "Torre simple Aire / 148 mm",
    "/images/components/thermalright-assassin-x-120-se.png",
    3,
    [
      { label: "Tipo", value: "Refrigeración por aire (Torre simple)", highlight: true },
      { label: "Sockets compatibles", value: "Intel LGA 1700, 1200, 115x / AMD AM5, AM4" },
      { label: "Altura total", value: "148 mm" },
      { label: "Holgura para RAM", value: "65 mm (sin invasión sobre ranuras DIMM)" },
      { label: "Capacidad térmica máxima", value: "225 W TDP" },
      { label: "Ventilador incluido", value: "1 x 120 mm TL-C12C PWM" }
    ],
    {
      coolingType: "Air",
      supportedSockets: ["LGA 1700","LGA 1200","LGA 115x","AM5","AM4"],
      radiatorSizeMm: null,
      radiatorThicknessMm: null,
      heightMm: 148,
      ramClearanceMm: 65,
      maxTdpSupportWatts: 225
    },
    "Disipador de aire de torre simple con 4 heatpipes y altura reducida de 148 mm para equipos económicos y compactos.",
    [
      "Con solo 148 mm de altura, encaja holgadamente en todos los gabinetes del catálogo, incluido el Cooler Master Q300L V2 (límite 159 mm).",
      "Su perfil delgado no sobresale sobre los módulos de RAM, permitiendo instalar memorias altas sin interferencias."
    ],
    "Thermalright Assassin X 120 Refined SE (AX120 R SE)"
  ),

  createItem(
    "cooler-deepcool-ak400", "cooler",
    "DeepCool AK400",
    "Torre simple Aire / 155 mm",
    "/images/components/deepcool-ak400.png",
    3,
    [
      { label: "Tipo", value: "Refrigeración por aire (Torre simple)", highlight: true },
      { label: "Sockets compatibles", value: "Intel LGA 1700, 1200, 115x / AMD AM5, AM4" },
      { label: "Altura total", value: "155 mm" },
      { label: "Holgura para RAM", value: "65 mm (diseño libre de interferencia con RAM)" },
      { label: "Capacidad térmica máxima", value: "220 W TDP" },
      { label: "Ventilador incluido", value: "1 x 120 mm FDB PWM" }
    ],
    {
      coolingType: "Air",
      supportedSockets: ["LGA 1700","LGA 1200","LGA 115x","AM5","AM4"],
      radiatorSizeMm: null,
      radiatorThicknessMm: null,
      heightMm: 155,
      ramClearanceMm: 65,
      maxTdpSupportWatts: 220
    },
    "Disipador de aire de torre simple con estética minimalista, 4 tubos de calor de contacto directo y hasta 220 W TDP.",
    [
      "Compatible con procesadores de gama entrada y media como Core i5-12400F, Core i5-14600K, Ryzen 5 7600 y Ryzen 7 7800X3D.",
      "Su altura de 155 mm es compatible con todos los gabinetes del catálogo y no interfiere con módulos RAM RGB altos."
    ],
    "DeepCool AK400 Black (R-AK400-BKNNMN-G-1)"
  ),

  createItem(
    "cooler-nzxt-kraken-240", "cooler",
    "NZXT Kraken 240",
    "Líquida AIO 240 mm / Pantalla LCD",
    "/images/components/nzxt-kraken-240.png",
    12,
    [
      { label: "Tipo", value: "Refrigeración líquida AIO 240 mm", highlight: true },
      { label: "Sockets compatibles", value: "Intel LGA 1700, 1200, 115x / AMD AM5, AM4" },
      { label: "Tamaño del radiador", value: "240 mm (275 x 123 x 27 mm)" },
      { label: "Grosor del radiador", value: "27 mm (53 mm con ventiladores F120P)" },
      { label: "Capacidad térmica máxima", value: "250 W" },
      { label: "Requisitos adicionales", value: "1 conector SATA de PSU y 1 cabezal USB 2.0 interno" }
    ],
    {
      coolingType: "AIO",
      supportedSockets: ["LGA 1700","LGA 1200","LGA 115x","AM5","AM4"],
      radiatorSizeMm: 240,
      radiatorThicknessMm: 27,
      heightMm: null,
      ramClearanceMm: null,
      maxTdpSupportWatts: 250
    },
    "Refrigeración líquida todo-en-uno de 240 mm con pantalla LCD personalizable y radiador estándar de 27 mm.",
    [
      "Al ser de 240 mm y 27 mm de grosor, es compatible con los 5 gabinetes del catálogo, incluidos NZXT H5 Flow y los Micro-ATX compactos.",
      "Sin restricciones de altura para memorias RAM de perfil alto."
    ],
    "NZXT Kraken 240 Black (RL-KN240-B1)"
  ),


  // ==========================================
  // 8. GABINETES (CASE)
  // ==========================================

  createItem(
    "case-lianli-o11-dynamic-evo", "case",
    "Lian Li O11 Dynamic EVO",
    "Panorámico Doble Cámara / ATX",
    "/images/components/lian-li-o11-dynamic-evo.png",
    0,
    [
      { label: "Factor de forma", value: "Mid-Tower Panorámico (Doble cámara)", highlight: true },
      { label: "Placas compatibles", value: "E-ATX (hasta 280 mm), ATX, Micro-ATX, Mini-ITX" },
      { label: "Largo máx. GPU", value: "426 mm" },
      { label: "Altura máx. cooler", value: "167 mm" },
      { label: "Radiadores soportados", value: "120 / 240 / 280 / 360 mm (hasta 55 mm de grosor de radiador)" },
      { label: "Ventiladores incluidos / máx.", value: "0 incluidos / hasta 10 x 120 mm o 6 x 140 mm" },
      { label: "Largo máx. PSU", value: "220 mm (ATX)" }
    ],
    {
      supportedFormFactors: ["E-ATX","ATX","Micro-ATX","Mini-ITX"],
      maxGpuLengthMm: 426,
      maxAirCoolerHeightMm: 167,
      supportedRadiatorSizesMm: [120,240,280,360],
      maxRadiatorThicknessMm: 55,
      maxPsuLengthMm: 220,
      supportedPsuFormFactors: ["ATX"],
      maxFans120Count: 10,
      maxFans140Count: 6,
      includedFansCount: 0,
      driveBays25Count: 6
    },
    "Gabinete panorámico de doble cámara con vidrio templado frontal y lateral, gran espacio para radiadores de 360 mm y GPUs tope de gama.",
    [
      "No incluye ventiladores de fábrica: requiere añadir al menos un kit de ventiladores para garantizar el flujo de aire.",
      "Soporta holgadamente fuentes extralargas como Seasonic PRIME TX-1300 (210 mm) y radiadores gruesos como Arctic Liquid Freezer III 360 (38 mm)."
    ],
    "Lian Li O11 Dynamic EVO Black (O11DEX)"
  ),

  createItem(
    "case-corsair-4000d-airflow", "case",
    "Corsair 4000D AIRFLOW",
    "Mid-Tower ATX / Flujo de aire",
    "/images/components/corsair-4000d-airflow.png",
    0,
    [
      { label: "Factor de forma", value: "Mid-Tower ATX", highlight: true },
      { label: "Placas compatibles", value: "E-ATX (305 x 277 mm), ATX, Micro-ATX, Mini-ITX" },
      { label: "Largo máx. GPU", value: "360 mm" },
      { label: "Altura máx. cooler", value: "170 mm" },
      { label: "Radiadores soportados", value: "120 / 240 / 280 / 360 mm (360 mm en frontal, 240/280 mm superior)" },
      { label: "Ventiladores incluidos / máx.", value: "2 x 120 mm incluidos / hasta 6 x 120 mm o 4 x 140 mm" },
      { label: "Largo máx. PSU", value: "180 mm (con jaula HDD instalada)" }
    ],
    {
      supportedFormFactors: ["E-ATX","ATX","Micro-ATX","Mini-ITX"],
      maxGpuLengthMm: 360,
      maxAirCoolerHeightMm: 170,
      supportedRadiatorSizesMm: [120,240,280,360],
      maxRadiatorThicknessMm: 38,
      maxPsuLengthMm: 180,
      supportedPsuFormFactors: ["ATX"],
      maxFans120Count: 6,
      maxFans140Count: 4,
      includedFansCount: 2,
      driveBays25Count: 2
    },
    "Gabinete Mid-Tower ATX con panel frontal metálico perforado, excelente flujo de aire y gestión de cables RapidRoute.",
    [
      "Con la jaula de discos instalada admite fuentes ATX de hasta 180 mm (incompatible en configuración estándar con Seasonic PRIME TX-1300 de 210 mm).",
      "Los radiadores de 360 mm se instalan únicamente en el panel frontal; verificar largo combinado si se usa con GPUs largas."
    ],
    "Corsair 4000D AIRFLOW Tempered Glass Black (CC-9011200-WW)"
  ),

  createItem(
    "case-nzxt-h5-flow", "case",
    "NZXT H5 Flow",
    "Mid-Tower ATX Compacto / Flujo de aire",
    "/images/components/nzxt-h5-flow.png",
    0,
    [
      { label: "Factor de forma", value: "Mid-Tower ATX Compacto", highlight: true },
      { label: "Placas compatibles", value: "ATX, Micro-ATX, Mini-ITX" },
      { label: "Largo máx. GPU", value: "365 mm" },
      { label: "Altura máx. cooler", value: "165 mm" },
      { label: "Radiadores soportados", value: "120 / 240 / 280 mm (sin soporte para 360 mm)" },
      { label: "Ventiladores incluidos / máx.", value: "2 x 120 mm incluidos / hasta 6 x 120 mm o 2 x 140 mm" },
      { label: "Largo máx. PSU", value: "185 mm (ATX)" }
    ],
    {
      supportedFormFactors: ["ATX","Micro-ATX","Mini-ITX"],
      maxGpuLengthMm: 365,
      maxAirCoolerHeightMm: 165,
      supportedRadiatorSizesMm: [120,240,280],
      maxRadiatorThicknessMm: 30,
      maxPsuLengthMm: 185,
      supportedPsuFormFactors: ["ATX"],
      maxFans120Count: 6,
      maxFans140Count: 2,
      includedFansCount: 2,
      driveBays25Count: 2
    },
    "Gabinete ATX compacto con frente mallado y ventilador inferior inclinado dedicado a refrigerar la tarjeta gráfica.",
    [
      "No admite radiadores de 360 mm (máximo 280 mm frontal y 240 mm superior con grosor estándar de 27-30 mm).",
      "Límite de altura de cooler de aire de 165 mm: encaja justo con Noctua NH-D15 si no se eleva el ventilador frontal."
    ],
    "NZXT H5 Flow (2022) Matte Black (CC-H51FB-01)"
  ),

  createItem(
    "case-asus-prime-ap201", "case",
    "ASUS Prime AP201 Mesh",
    "Micro-ATX Compacto / Malla 33L",
    "/images/components/asus-prime-ap201-mesh.png",
    0,
    [
      { label: "Factor de forma", value: "Mini-Tower Micro-ATX (33 litros)", highlight: true },
      { label: "Placas compatibles", value: "Micro-ATX, Mini-ITX" },
      { label: "Largo máx. GPU", value: "338 mm" },
      { label: "Altura máx. cooler", value: "170 mm" },
      { label: "Radiadores soportados", value: "120 / 240 / 280 / 360 mm (superior hasta 38 mm de radiador)" },
      { label: "Ventiladores incluidos / máx.", value: "1 x 120 mm trasero incluido / hasta 6 x 120 mm o 2 x 140 mm" },
      { label: "Largo máx. PSU", value: "180 mm (ATX en montaje frontal)" }
    ],
    {
      supportedFormFactors: ["Micro-ATX","Mini-ITX"],
      maxGpuLengthMm: 338,
      maxAirCoolerHeightMm: 170,
      supportedRadiatorSizesMm: [120,240,280,360],
      maxRadiatorThicknessMm: 38,
      maxPsuLengthMm: 180,
      supportedPsuFormFactors: ["ATX"],
      maxFans120Count: 6,
      maxFans140Count: 2,
      includedFansCount: 1,
      driveBays25Count: 4
    },
    "Gabinete Micro-ATX de 33 litros completamente mallado con soporte excepcional para radiadores de hasta 360 mm.",
    [
      "Incompatible con placas base de tamaño ATX estándar; requiere placa Micro-ATX o Mini-ITX.",
      "Admite fuentes ATX de 140 a 180 mm; las fuentes compactas de 140-160 mm dejan mayor margen de cables sobre la tarjeta gráfica."
    ],
    "ASUS Prime AP201 MicroATX Mesh Black (90DC00G0-B39000)"
  ),

  createItem(
    "case-cooler-master-q300l-v2", "case",
    "Cooler Master MasterBox Q300L V2",
    "Micro-ATX Económico / Vidrio Templado",
    "/images/components/cooler-master-q300l-v2.png",
    0,
    [
      { label: "Factor de forma", value: "Mini-Tower Micro-ATX", highlight: true },
      { label: "Placas compatibles", value: "Micro-ATX, Mini-ITX" },
      { label: "Largo máx. GPU", value: "360 mm" },
      { label: "Altura máx. cooler", value: "159 mm" },
      { label: "Radiadores soportados", value: "120 / 240 mm (frontal hasta 240 mm)" },
      { label: "Ventiladores incluidos / máx.", value: "1 x 120 mm trasero incluido / hasta 6 x 120 mm o 2 x 140 mm" },
      { label: "Largo máx. PSU", value: "160 mm (ATX)" }
    ],
    {
      supportedFormFactors: ["Micro-ATX","Mini-ITX"],
      maxGpuLengthMm: 360,
      maxAirCoolerHeightMm: 159,
      supportedRadiatorSizesMm: [120,240],
      maxRadiatorThicknessMm: 30,
      maxPsuLengthMm: 160,
      supportedPsuFormFactors: ["ATX"],
      maxFans120Count: 6,
      maxFans140Count: 2,
      includedFansCount: 1,
      driveBays25Count: 2
    },
    "Gabinete Micro-ATX accesible con panel lateral de vidrio templado, USB-C frontal y filtros magnéticos perforados.",
    [
      "Solo acepta placas Micro-ATX o Mini-ITX y fuentes ATX de hasta 160 mm de largo.",
      "Altura máxima de disipador de aire de 159 mm: compatible con DeepCool AK400 (155 mm) y Assassin X 120 (148 mm), pero incompatible con DeepCool AK620 (160 mm) y Noctua NH-D15 (165 mm)."
    ],
    "Cooler Master MasterBox Q300L V2 (Q300LV2-KGNN-S00)"
  ),


  // ==========================================
  // 9. KITS DE VENTILADORES (FANS)
  // ==========================================

  createItem(
    "fans-thermalright-tl-c12c-3pack", "fans",
    "Thermalright TL-C12C X3 (Pack 3x120mm)",
    "3 x 120 mm / PWM / Sin RGB",
    "/images/components/thermalright-tl-c12c-3pack.png",
    7,
    [
      { label: "Tamaño", value: "120 mm (120 x 120 x 25 mm)", highlight: true },
      { label: "Cantidad", value: "3 unidades" },
      { label: "Conector de energía", value: "4-pin PWM (con encadenado daisy-chain)" },
      { label: "Iluminación", value: "Sin RGB" },
      { label: "Flujo de aire", value: "66.17 CFM por ventilador" },
      { label: "Presión estática", value: "1.53 mmH2O" },
      { label: "Nivel de ruido", value: "25.6 dBA máximo" }
    ],
    {
      fanSizeMm: 120,
      quantity: 3,
      powerConnector: "4-pin PWM",
      rgbType: "None",
      includesController: false,
      airflowCfm: 66.17,
      staticPressureMmH2O: 1.53,
      maxNoiseDba: 25.6
    },
    "Kit económico de 3 ventiladores PWM de 120 mm con rodamiento S-FDB y excelente flujo de aire sin iluminación.",
    [
      "Se conectan en cadena (daisy-chain) a un único cabezal SYS_FAN de 4 pines en la placa base sin requerir controlador externo.",
      "Compatible con todos los gabinetes del catálogo que dispongan de al menos 3 espacios libres de 120 mm."
    ],
    "Thermalright TL-C12C X3 Value Pack (3x120mm PWM Black)"
  ),

  createItem(
    "fans-arctic-p12-argb-3pack", "fans",
    "ARCTIC P12 PWM PST A-RGB (Pack 3x120mm)",
    "3 x 120 mm / PWM PST / ARGB 5V",
    "/images/components/arctic-p12-pwm-pst-argb-3pack.png",
    6,
    [
      { label: "Tamaño", value: "120 mm (120 x 120 x 25 mm)", highlight: true },
      { label: "Cantidad", value: "3 unidades" },
      { label: "Conector de energía", value: "4-pin PWM (PST daisy-chain integrado)" },
      { label: "Iluminación", value: "ARGB 5V 3-pin (12 LEDs por ventilador)" },
      { label: "Flujo de aire", value: "48.8 CFM por ventilador" },
      { label: "Presión estática", value: "1.85 mmH2O" },
      { label: "Nivel de ruido", value: "22.5 dBA máximo" }
    ],
    {
      fanSizeMm: 120,
      quantity: 3,
      powerConnector: "4-pin PWM",
      rgbType: "ARGB 5V 3-pin",
      includesController: false,
      airflowCfm: 48.8,
      staticPressureMmH2O: 1.85,
      maxNoiseDba: 22.5
    },
    "Pack de 3 ventiladores de 120 mm silenciosos con tecnología PWM Sharing (PST), modo 0 dB y LEDs ARGB direccionables.",
    [
      "Permite encadenar tanto la alimentación 4-pin PWM como la señal ARGB 5V 3-pin en un solo cabezal de la placa base.",
      "Optimizado para alta presión estática, ideal para gabinetes con mallas tupidas como ASUS Prime AP201 o Corsair 4000D Airflow."
    ],
    "ARCTIC P12 PWM PST A-RGB 0dB Value Pack 3-Pack (ACFAN00258A)"
  ),

  createItem(
    "fans-lianli-sl-inf-120-3pack", "fans",
    "Lian Li UNI FAN SL-INFINITY 120 (Pack 3x120mm)",
    "3 x 120 mm / Espejo Infinito / Con Controlador",
    "/images/components/lian-li-uni-fan-sl-inf-120-3pack.png",
    12,
    [
      { label: "Tamaño", value: "120 mm (122.1 x 120 x 25 mm)", highlight: true },
      { label: "Cantidad", value: "3 unidades + controlador UNI HUB" },
      { label: "Conector de energía", value: "Hub propietario (alimentado por SATA y USB 2.0 interno)" },
      { label: "Iluminación", value: "Controlador propietario (40 LEDs por ventilador, espejo infinito)" },
      { label: "Flujo de aire", value: "61.3 CFM por ventilador" },
      { label: "Presión estática", value: "2.66 mmH2O" },
      { label: "Nivel de ruido", value: "29.0 dBA máximo" }
    ],
    {
      fanSizeMm: 120,
      quantity: 3,
      powerConnector: "Proprietary Hub",
      rgbType: "Proprietary Controller",
      includesController: true,
      airflowCfm: 61.3,
      staticPressureMmH2O: 2.66,
      maxNoiseDba: 29
    },
    "Kit modular premium de 3 ventiladores acoplables sin cables entre sí, con iluminación espejo infinito y controlador L-Connect 3.",
    [
      "Incluye controlador UNI HUB que gestiona hasta 16 ventiladores mediante 1 cabezal USB 2.0 interno y conectores SATA de la fuente.",
      "Diseño modular interconectable pensado especialmente para gabinetes panorámicos como Lian Li O11 Dynamic EVO."
    ],
    "Lian Li UNI FAN SL-INFINITY 120 Triple Pack Black (UF-SLIN120-3B)"
  ),

  createItem(
    "fans-corsair-af140-rgb-2pack", "fans",
    "Corsair iCUE AF140 RGB ELITE (Pack 2x140mm)",
    "2 x 140 mm / PWM / Con Controlador iCUE",
    "/images/components/corsair-af140-rgb-elite-2pack.png",
    10,
    [
      { label: "Tamaño", value: "140 mm (140 x 140 x 25 mm)", highlight: true },
      { label: "Cantidad", value: "2 unidades + Lighting Node CORE" },
      { label: "Conector de energía", value: "4-pin PWM" },
      { label: "Iluminación", value: "Controlador propietario Corsair iCUE (8 LEDs RGB por ventilador)" },
      { label: "Flujo de aire", value: "89.0 CFM por ventilador" },
      { label: "Presión estática", value: "2.0 mmH2O" },
      { label: "Nivel de ruido", value: "33.8 dBA máximo" }
    ],
    {
      fanSizeMm: 140,
      quantity: 2,
      powerConnector: "4-pin PWM",
      rgbType: "Proprietary Controller",
      includesController: true,
      airflowCfm: 89,
      staticPressureMmH2O: 2,
      maxNoiseDba: 33.8
    },
    "Pack de 2 ventiladores de 140 mm de alto flujo de aire con tecnología AirGuide y controlador Lighting Node CORE incluido.",
    [
      "Requiere un gabinete con soporte para al menos 2 ventiladores de 140 mm (todos los gabinetes del catálogo admiten 2 o más unidades de 140 mm).",
      "El controlador Lighting Node CORE incluido requiere 1 conector de alimentación SATA y 1 cabezal USB 2.0 interno."
    ],
    "Corsair iCUE AF140 RGB ELITE 140mm Dual Fan Kit (CO-9050156-WW)"
  ),

  createItem(
    "fans-noctua-nf-a12x25-single", "fans",
    "Noctua NF-A12x25 PWM chromax.black",
    "1 x 120 mm / PWM / Ultra silencioso",
    "/images/components/noctua-nf-a12x25-chromax.png",
    2,
    [
      { label: "Tamaño", value: "120 mm (120 x 120 x 25 mm)", highlight: true },
      { label: "Cantidad", value: "1 unidad" },
      { label: "Conector de energía", value: "4-pin PWM" },
      { label: "Iluminación", value: "Sin RGB (acabado negro con almohadillas intercambiables)" },
      { label: "Flujo de aire", value: "60.1 CFM" },
      { label: "Presión estática", value: "2.34 mmH2O" },
      { label: "Nivel de ruido", value: "22.6 dBA máximo" }
    ],
    {
      fanSizeMm: 120,
      quantity: 1,
      powerConnector: "4-pin PWM",
      rgbType: "None",
      includesController: false,
      airflowCfm: 60.1,
      staticPressureMmH2O: 2.34,
      maxNoiseDba: 22.6
    },
    "Ventilador individual de 120 mm de referencia acústica para extracción trasera o reemplazo de alto rendimiento.",
    [
      "Unidad individual ideal como ventilador de escape trasero o refuerzo puntual en cualquier gabinete del catálogo.",
      "Se conecta directamente a un cabezal 4-pin PWM de placa base e incluye cable adaptador de bajo ruido (L.N.A.)."
    ],
    "Noctua NF-A12x25 PWM chromax.black.swap (1x120mm)"
  )

];
