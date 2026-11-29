
export type ComponentId = 'cpu' | 'gpu' | 'ram' | 'motherboard' | 'psu' | 'storage' | 'cooler';

export interface ComponentSpec {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface PCComponentData {
  id: ComponentId;
  name: string;
  category: string;
  subtitle: string;
  icon: string;
  color: string;
  glowColor: string;
  position: [number, number, number];
  explodedOffset: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  shortSummary: string;
  detailedSpecs: ComponentSpec[];
  defaultExplanation: string;
  powerDrawWatts: number;
}

// ==========================================
// ESPECIFICACIONES NORMALIZADAS DE COMPATIBILIDAD
// ==========================================

export type MemoryType = 'DDR4' | 'DDR5';

export interface CpuCompatibilitySpecs {
  socket: string;
  supportedMemoryTypes: MemoryType[];
  maxMemorySpeedMTs: number;
  maxMemoryCapacityGB: number;
  pcieVersion: string;
  hasIntegratedGraphics: boolean;
  tdpWatts: number;
  maxPowerDrawWatts: number;
}

export interface MotherboardCompatibilitySpecs {
  socket: string;
  chipset: string;
  formFactor: 'ATX' | 'Micro-ATX' | 'Mini-ITX';
  memoryType: MemoryType;
  memorySlots: number;
  maxMemoryCapacityGB: number;
  maxMemorySpeedMTs: number;
  pcieX16Version: string;
  m2SlotsTotal: number;
  m2Gen5Slots: number;
  sataPorts: number;
  cpuPowerConnectors: string;
}

export interface RamCompatibilitySpecs {
  memoryType: MemoryType;
  capacityGB: number;
  modulesCount: number;
  speedMTs: number;
  casLatency: string;
  heightMm: number;
  ocProfile: string;
}

export interface GpuCompatibilitySpecs {
  pcieInterface: string;
  lengthMm: number;
  slotWidth: number;
  powerConnectors: string;
  requires12Vhpwr: boolean;
  recommendedPsuWatts: number;
  powerDrawWatts: number;
}

export interface StorageCompatibilitySpecs {
  storageType: 'NVMe' | 'SATA';
  interface: string;
  formFactor: string;
  capacityGB: number;
  includesHeatsink: boolean;
}

export interface CoolerCompatibilitySpecs {
  coolingType: 'AIO' | 'Air';
  supportedSockets: string[];
  radiatorSizeMm: number | null;
  radiatorThicknessMm: number | null;
  heightMm: number | null;
  ramClearanceMm: number | null;
  maxTdpSupportWatts: number;
}

export interface PsuCompatibilitySpecs {
  capacityWatts: number;
  formFactor: 'ATX' | 'SFX' | 'SFX-L';
  lengthMm: number;
  atxStandard: string;
  hasNative12Vhpwr: boolean;
  pcie8PinCount: number;
  eps8PinCpuCount: number;
  sataPowerCount: number;
}

export interface CompatibilitySpecsMap {
  cpu: CpuCompatibilitySpecs;
  motherboard: MotherboardCompatibilitySpecs;
  ram: RamCompatibilitySpecs;
  gpu: GpuCompatibilitySpecs;
  storage: StorageCompatibilitySpecs;
  cooler: CoolerCompatibilitySpecs;
  psu: PsuCompatibilitySpecs;
}

export type CompatibilitySpecs = CompatibilitySpecsMap[ComponentId];

// ==========================================
// INVENTARIO DE COMPONENTES
// ==========================================

export interface InventoryComponent {
  id: string;
  componentId: ComponentId;
  name: string;
  subtitle: string;
  referenceEdition?: string;
  imageUrl: string;
  powerDrawWatts: number;
  detailedSpecs: ComponentSpec[];
  compatibilitySpecs: CompatibilitySpecs;
  shortSummary: string;
  defaultExplanation: string;
  compatibilityNotes: string[];
}

export type ViewMode = 'standard' | 'exploded';

export type BuildPreset = 'gaming' | 'workstation' | 'compact';

export interface HardwarePreset {
  id: BuildPreset;
  name: string;
  tagline: string;
  totalPowerWatts: number;
  estPrice: string;
  components: Record<ComponentId, {
    name: string;
    subtitle: string;
    specs: ComponentSpec[];
  }>;
}
