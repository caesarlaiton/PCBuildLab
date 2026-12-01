import type { InventoryComponent } from '../types';
import { COMPONENT_INVENTORY } from '../data/inventoryData';
import { CPU_PERFORMANCE, GPU_PERFORMANCE } from '../data/performanceData';

// ==========================================
// ANÁLISIS DE CUELLO DE BOTELLA CPU-GPU
// ==========================================
// Modelo simplificado:
// - La CPU fija un "techo" de FPS que casi no depende de la resolución.
// - La GPU fija un techo que baja cuanto mayor es la resolución.
// - El componente con el techo más bajo es el que limita el rendimiento.
// Que limite la GPU es lo normal (y lo deseable) en gaming; que limite la CPU
// significa que la GPU se queda esperando y se desaprovecha.

export type Resolution = '1080p' | '1440p' | '4k';
export type BottleneckSeverity = 'balanced' | 'mild' | 'moderate' | 'severe';

export interface BottleneckResult {
  resolution: Resolution;
  limitedBy: 'cpu' | 'gpu';
  /** Cuánto se queda sin aprovechar el componente más potente (0-100). */
  percent: number;
  severity: BottleneckSeverity;
  /** Techos relativos de FPS (índices comparables, no FPS reales). */
  cpuIndex: number;
  gpuIndex: number;
  message: string;
  recommendation: string | null;
}

export const RESOLUTIONS: Resolution[] = ['1080p', '1440p', '4k'];

export const RESOLUTION_LABELS: Record<Resolution, string> = {
  '1080p': '1080p',
  '1440p': '1440p',
  '4k': '4K'
};

export const SEVERITY_LABELS: Record<BottleneckSeverity, string> = {
  balanced: 'Equilibrado',
  mild: 'Leve',
  moderate: 'Moderado',
  severe: 'Severo'
};

// Constantes calibradas para que, por ejemplo:
// 7800X3D + RTX 4090 → CPU leve a 1080p y equilibrado a 1440p/4K;
// i3-14100 + RTX 4090 → CPU severo a 1080p; i9 + RX 6600 → GPU muy por debajo.
const CPU_FACTOR = 2;
const GPU_FACTOR: Record<Resolution, number> = {
  '1080p': 2.3,
  '1440p': 1.75,
  '4k': 1
};

// Umbrales (%) cuando limita la CPU: cualquier desaprovechamiento de la GPU importa.
const CPU_LIMIT_THRESHOLDS = { mild: 10, moderate: 20, severe: 35 };
// Umbrales (%) cuando limita la GPU: es lo esperado, solo avisamos si la CPU está muy sobrada.
const GPU_LIMIT_THRESHOLDS = { mild: 55, moderate: 70 };

const cpuCeiling = (gaming: number) => gaming * CPU_FACTOR;
const gpuCeiling = (raster: number, resolution: Resolution) => raster * GPU_FACTOR[resolution];

const bottleneckPercent = (a: number, b: number) =>
  Math.round((1 - Math.min(a, b) / Math.max(a, b)) * 100);

const severityFor = (limitedBy: 'cpu' | 'gpu', percent: number): BottleneckSeverity => {
  if (limitedBy === 'cpu') {
    if (percent >= CPU_LIMIT_THRESHOLDS.severe) return 'severe';
    if (percent >= CPU_LIMIT_THRESHOLDS.moderate) return 'moderate';
    if (percent >= CPU_LIMIT_THRESHOLDS.mild) return 'mild';
    return 'balanced';
  }
  if (percent >= GPU_LIMIT_THRESHOLDS.moderate) return 'moderate';
  if (percent >= GPU_LIMIT_THRESHOLDS.mild) return 'mild';
  return 'balanced';
};

export function hasPerformanceData(product: InventoryComponent | null | undefined): boolean {
  if (!product) return false;
  return product.componentId === 'cpu'
    ? Boolean(CPU_PERFORMANCE[product.id])
    : product.componentId === 'gpu'
      ? Boolean(GPU_PERFORMANCE[product.id])
      : false;
}

const fastestCpu = () =>
  COMPONENT_INVENTORY.filter((p) => p.componentId === 'cpu' && CPU_PERFORMANCE[p.id]).sort(
    (a, b) => CPU_PERFORMANCE[b.id].gaming - CPU_PERFORMANCE[a.id].gaming
  )[0];

const fastestGpu = () =>
  COMPONENT_INVENTORY.filter((p) => p.componentId === 'gpu' && GPU_PERFORMANCE[p.id]).sort(
    (a, b) => GPU_PERFORMANCE[b.id].raster - GPU_PERFORMANCE[a.id].raster
  )[0];

// Busca en el catálogo la pieza más modesta (menor índice) que deja el ensamble equilibrado.
function findBalancingCpu(gpuIdx: number): InventoryComponent | undefined {
  return COMPONENT_INVENTORY.filter((p) => p.componentId === 'cpu' && CPU_PERFORMANCE[p.id])
    .filter((p) => {
      const cpuIdx = cpuCeiling(CPU_PERFORMANCE[p.id].gaming);
      return cpuIdx >= gpuIdx || bottleneckPercent(cpuIdx, gpuIdx) < CPU_LIMIT_THRESHOLDS.mild;
    })
    .sort((a, b) => CPU_PERFORMANCE[a.id].gaming - CPU_PERFORMANCE[b.id].gaming)[0];
}

function findBalancingGpu(cpuIdx: number, resolution: Resolution): InventoryComponent | undefined {
  return COMPONENT_INVENTORY.filter((p) => p.componentId === 'gpu' && GPU_PERFORMANCE[p.id])
    .filter((p) => {
      const gpuIdx = gpuCeiling(GPU_PERFORMANCE[p.id].raster, resolution);
      return gpuIdx >= cpuIdx || bottleneckPercent(cpuIdx, gpuIdx) < GPU_LIMIT_THRESHOLDS.mild;
    })
    .sort((a, b) => GPU_PERFORMANCE[a.id].raster - GPU_PERFORMANCE[b.id].raster)[0];
}

export function analyzeBottleneck(
  cpu: InventoryComponent | null | undefined,
  gpu: InventoryComponent | null | undefined,
  resolution: Resolution
): BottleneckResult | null {
  const cpuPerf = cpu ? CPU_PERFORMANCE[cpu.id] : undefined;
  const gpuPerf = gpu ? GPU_PERFORMANCE[gpu.id] : undefined;
  if (!cpu || !gpu || !cpuPerf || !gpuPerf) return null;

  const cpuIndex = Math.round(cpuCeiling(cpuPerf.gaming));
  const gpuIndex = Math.round(gpuCeiling(gpuPerf.raster, resolution));
  const limitedBy: 'cpu' | 'gpu' = cpuIndex < gpuIndex ? 'cpu' : 'gpu';
  const percent = bottleneckPercent(cpuIndex, gpuIndex);
  const severity = severityFor(limitedBy, percent);
  const res = RESOLUTION_LABELS[resolution];

  let message: string;
  let recommendation: string | null = null;

  if (limitedBy === 'cpu') {
    if (severity === 'balanced') {
      message = `A ${res}, ${cpu.name} y ${gpu.name} están bien equilibrados: la CPU apenas frena a la GPU (${percent}%).`;
    } else {
      message = `A ${res}, ${cpu.name} limita a ${gpu.name}: la GPU queda aproximadamente un ${percent}% sin aprovechar porque la CPU no prepara los fotogramas lo bastante rápido.`;
      const betterCpu = findBalancingCpu(gpuIndex);
      const topCpu = fastestCpu();
      if (betterCpu && betterCpu.id !== cpu.id) {
        recommendation = `Para aprovechar la GPU a ${res}, una CPU como ${betterCpu.name} equilibraría el ensamble (revisa el socket y la placa base). Otra opción es jugar a mayor resolución, donde la GPU trabaja más.`;
      } else if (topCpu && CPU_PERFORMANCE[topCpu.id].gaming > cpuPerf.gaming) {
        recommendation = `Ninguna CPU del catálogo elimina del todo este cuello a ${res}, pero ${topCpu.name} (la más rápida en juegos) lo reduciría al máximo (revisa el socket y la placa base). A mayor resolución la carga pasa a la GPU.`;
      } else {
        recommendation = `${cpu.name} ya es la CPU más rápida para juegos del catálogo: este pequeño cuello a ${res} es normal con una GPU tan potente y desaparece a mayor resolución.`;
      }
    }
  } else if (severity === 'balanced') {
    message = `A ${res}, la GPU ${gpu.name} es la que marca el ritmo y ${cpu.name} le sobra margen: es la situación ideal para jugar.`;
  } else {
    message = `A ${res}, ${gpu.name} se queda corta para ${cpu.name}: la CPU podría entregar aproximadamente un ${percent}% más de fotogramas de los que la GPU puede dibujar.`;
    const betterGpu = findBalancingGpu(cpuIndex, resolution);
    const topGpu = fastestGpu();
    if (betterGpu && betterGpu.id !== gpu.id) {
      recommendation = `Para aprovechar la CPU a ${res}, una GPU como ${betterGpu.name} equilibraría el ensamble (revisa la fuente de poder y el espacio en el gabinete). Si el presupuesto es limitado, una CPU más modesta también rendiría igual con esta GPU.`;
    } else if (topGpu && GPU_PERFORMANCE[topGpu.id].raster > gpuPerf.raster) {
      recommendation = `Ninguna GPU del catálogo equilibra del todo esta CPU a ${res}, pero ${topGpu.name} se acercaría al máximo. También puedes bajar la resolución o los ajustes gráficos para obtener más FPS.`;
    } else {
      recommendation = `${gpu.name} ya es la GPU más potente del catálogo: a ${res} es normal que la GPU marque el límite. Baja ajustes gráficos si necesitas más FPS.`;
    }
  }

  return { resolution, limitedBy, percent, severity, cpuIndex, gpuIndex, message, recommendation };
}

export function analyzeAllResolutions(
  cpu: InventoryComponent | null | undefined,
  gpu: InventoryComponent | null | undefined
): BottleneckResult[] {
  return RESOLUTIONS.map((r) => analyzeBottleneck(cpu, gpu, r)).filter(
    (r): r is BottleneckResult => r !== null
  );
}

/** Texto corto de una línea, útil para el PDF y para el contexto de la IA. */
export function formatBottleneckLine(result: BottleneckResult): string {
  const who = result.limitedBy === 'cpu' ? 'limita la CPU' : 'limita la GPU';
  return `${RESOLUTION_LABELS[result.resolution]}: ${who} ${result.percent}% (${SEVERITY_LABELS[result.severity].toLowerCase()})`;
}
