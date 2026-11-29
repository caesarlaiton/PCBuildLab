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
  )

];
