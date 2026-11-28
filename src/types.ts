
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
// INVENTARIO DE COMPONENTES
// ==========================================

export interface InventoryComponent {
  id: string;
  componentId: ComponentId;
  name: string;
  subtitle: string;
  imageUrl: string;
  powerDrawWatts: number;
  detailedSpecs: ComponentSpec[];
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
