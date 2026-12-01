// ==========================================
// ÍNDICES DE RENDIMIENTO RELATIVO (CPU / GPU)
// ==========================================
// Valores ORIENTATIVOS basados en promedios de benchmarks públicos (rendimiento
// relativo en juegos). No son FPS reales: solo sirven para comparar piezas entre
// sí y estimar el equilibrio CPU-GPU en src/utils/bottleneck.ts.
//
// - CPU.gaming: rendimiento en juegos con una GPU tope de gama a 1080p (Ryzen 7 7800X3D = 100).
// - CPU.multiThread: rendimiento multinúcleo en productividad (Core i9-14900KS = 100).
// - GPU.raster: rendimiento en rasterización a 4K (GeForce RTX 4090 = 100).

export interface CpuPerformance {
  gaming: number;
  multiThread: number;
}

export interface GpuPerformance {
  raster: number;
}

export const CPU_PERFORMANCE: Record<string, CpuPerformance> = {
  'cpu-amd-ryzen-7-7800x3d': { gaming: 100, multiThread: 46 },
  'cpu-amd-ryzen-9-7950x3d': { gaming: 98, multiThread: 93 },
  'cpu-intel-i9-14900ks': { gaming: 97, multiThread: 100 },
  'cpu-intel-i7-14700k': { gaming: 93, multiThread: 88 },
  'cpu-intel-i5-14600k': { gaming: 88, multiThread: 64 },
  'cpu-amd-ryzen-5-7600': { gaming: 82, multiThread: 40 },
  'cpu-amd-ryzen-5-7500f': { gaming: 80, multiThread: 38 },
  'cpu-intel-i5-12400f': { gaming: 72, multiThread: 31 },
  'cpu-intel-i3-14100': { gaming: 66, multiThread: 24 }
};

export const GPU_PERFORMANCE: Record<string, GpuPerformance> = {
  'gpu-rtx-4090': { raster: 100 },
  'gpu-rx-7900-xtx': { raster: 77 },
  'gpu-rtx-4080-super': { raster: 76 },
  'gpu-rtx-4070-super': { raster: 55 },
  'gpu-rx-7800-xt': { raster: 50 },
  'gpu-rtx-4060-ti-8gb': { raster: 37 },
  'gpu-rtx-4060': { raster: 31 },
  'gpu-rx-7600': { raster: 30 },
  'gpu-rx-6600': { raster: 25 }
};
