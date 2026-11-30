import type {
  CaseCompatibilitySpecs,
  ComponentId,
  CoolerCompatibilitySpecs,
  CpuCompatibilitySpecs,
  FansCompatibilitySpecs,
  GpuCompatibilitySpecs,
  InventoryComponent,
  MotherboardCompatibilitySpecs,
  PsuCompatibilitySpecs,
  RamCompatibilitySpecs,
  StorageCompatibilitySpecs
} from '../types';

// ==========================================
// TIPOS Y LÍMITES DE REFERENCIA DEL CHASIS 3D
// ==========================================

export type CompatibilityStatus =
  | 'compatible'
  | 'warning'
  | 'incompatible';

export interface CompatibilityResult {
  status: CompatibilityStatus;
  title: string;
  message: string;
  components: string[];
}

export const CASE_REFERENCE_LIMITS = {
  name: 'Chasis Panorámico Doble Cámara (Referencia 3D)',
  supportedFormFactors: ['ATX', 'Micro-ATX', 'Mini-ITX'] as const,
  maxGpuLengthMm: 400,
  maxAirCoolerHeightMm: 170,
  supportedRadiatorSizesMm: [240, 280, 360],
  maxPsuLengthMm: 220,
  recommendedTopRadiatorThicknessMm: 30
};

// ==========================================
// HELPERS DE LECTURA DE ESPECIFICACIONES
// ==========================================

function getSpec(
  component: InventoryComponent | undefined,
  label: string
): string | undefined {
  return component?.detailedSpecs.find(
    (spec) => spec.label.toLowerCase() === label.toLowerCase()
  )?.value;
}

function asCpuSpecs(c: InventoryComponent | undefined): CpuCompatibilitySpecs | undefined {
  return c?.componentId === 'cpu' ? (c.compatibilitySpecs as CpuCompatibilitySpecs) : undefined;
}

function asMoboSpecs(c: InventoryComponent | undefined): MotherboardCompatibilitySpecs | undefined {
  return c?.componentId === 'motherboard'
    ? (c.compatibilitySpecs as MotherboardCompatibilitySpecs)
    : undefined;
}

function asRamSpecs(c: InventoryComponent | undefined): RamCompatibilitySpecs | undefined {
  return c?.componentId === 'ram' ? (c.compatibilitySpecs as RamCompatibilitySpecs) : undefined;
}

function asGpuSpecs(c: InventoryComponent | undefined): GpuCompatibilitySpecs | undefined {
  return c?.componentId === 'gpu' ? (c.compatibilitySpecs as GpuCompatibilitySpecs) : undefined;
}

function asStorageSpecs(c: InventoryComponent | undefined): StorageCompatibilitySpecs | undefined {
  return c?.componentId === 'storage'
    ? (c.compatibilitySpecs as StorageCompatibilitySpecs)
    : undefined;
}

function asCoolerSpecs(c: InventoryComponent | undefined): CoolerCompatibilitySpecs | undefined {
  return c?.componentId === 'cooler'
    ? (c.compatibilitySpecs as CoolerCompatibilitySpecs)
    : undefined;
}

function asPsuSpecs(c: InventoryComponent | undefined): PsuCompatibilitySpecs | undefined {
  return c?.componentId === 'psu' ? (c.compatibilitySpecs as PsuCompatibilitySpecs) : undefined;
}

function asCaseSpecs(c: InventoryComponent | undefined): CaseCompatibilitySpecs | undefined {
  return c?.componentId === 'case' ? (c.compatibilitySpecs as CaseCompatibilitySpecs) : undefined;
}

function asFansSpecs(c: InventoryComponent | undefined): FansCompatibilitySpecs | undefined {
  return c?.componentId === 'fans' ? (c.compatibilitySpecs as FansCompatibilitySpecs) : undefined;
}

// ==========================================
// VALIDAR CPU Y PLACA BASE
// ==========================================

export function validateCpuMotherboard(
  cpu: InventoryComponent | undefined,
  motherboard: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!cpu || !motherboard) return [];

  const cpuSocket = asCpuSpecs(cpu)?.socket || getSpec(cpu, 'Socket');
  const motherboardSocket =
    asMoboSpecs(motherboard)?.socket || getSpec(motherboard, 'Socket');

  if (!cpuSocket || !motherboardSocket) {
    return [
      {
        status: 'warning',
        title: 'Compatibilidad de socket no verificada',
        message: 'Falta información para comprobar el socket de ambos componentes.',
        components: [cpu.name, motherboard.name]
      }
    ];
  }

  if (cpuSocket.toLowerCase() !== motherboardSocket.toLowerCase()) {
    return [
      {
        status: 'incompatible',
        title: 'Procesador y placa base incompatibles',
        message: `El procesador utiliza socket ${cpuSocket}, mientras que la placa base utiliza socket ${motherboardSocket}. Necesitas una placa base con socket ${cpuSocket}.`,
        components: [cpu.name, motherboard.name]
      }
    ];
  }

  return [
    {
      status: 'compatible',
      title: 'Socket CPU y placa base compatible',
      message: `Ambos componentes utilizan socket ${cpuSocket}.`,
      components: [cpu.name, motherboard.name]
    }
  ];
}

// ==========================================
// VALIDAR CPU Y MEMORIA RAM
// ==========================================

export function validateCpuRam(
  cpu: InventoryComponent | undefined,
  ram: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!cpu || !ram) return [];

  const cpuSpecs = asCpuSpecs(cpu);
  const ramSpecs = asRamSpecs(ram);
  if (!cpuSpecs || !ramSpecs) return [];

  if (!cpuSpecs.supportedMemoryTypes.includes(ramSpecs.memoryType)) {
    return [
      {
        status: 'incompatible',
        title: 'Memoria RAM incompatible con el procesador',
        message: `${cpu.name} admite únicamente ${cpuSpecs.supportedMemoryTypes.join(' / ')}, mientras que ${ram.name} es ${ramSpecs.memoryType}.`,
        components: [cpu.name, ram.name]
      }
    ];
  }

  if (ramSpecs.capacityGB > cpuSpecs.maxMemoryCapacityGB) {
    return [
      {
        status: 'incompatible',
        title: 'Capacidad de RAM excede el límite del procesador',
        message: `El kit tiene ${ramSpecs.capacityGB} GB, pero ${cpu.name} admite hasta ${cpuSpecs.maxMemoryCapacityGB} GB.`,
        components: [cpu.name, ram.name]
      }
    ];
  }

  return [
    {
      status: 'compatible',
      title: 'Memoria compatible con el procesador',
      message: `${cpu.name} soporta memoria ${ramSpecs.memoryType} (${ramSpecs.capacityGB} GB).`,
      components: [cpu.name, ram.name]
    }
  ];
}

// ==========================================
// VALIDAR RAM Y PLACA BASE
// ==========================================

export function validateRamMotherboard(
  ram: InventoryComponent | undefined,
  motherboard: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!ram || !motherboard) return [];

  const ramSpecs = asRamSpecs(ram);
  const moboSpecs = asMoboSpecs(motherboard);

  const ramType = ramSpecs?.memoryType || getSpec(ram, 'Tipo');
  const motherboardMemory = moboSpecs?.memoryType || getSpec(motherboard, 'Memoria');

  if (!ramType || !motherboardMemory) {
    return [
      {
        status: 'warning',
        title: 'Compatibilidad de memoria no verificada',
        message:
          'Falta información sobre el tipo de memoria RAM o el tipo admitido por la placa base.',
        components: [ram.name, motherboard.name]
      }
    ];
  }

  if (ramType.trim().toLowerCase() !== motherboardMemory.trim().toLowerCase()) {
    return [
      {
        status: 'incompatible',
        title: 'Memoria RAM incompatible con la placa base',
        message: `La memoria RAM es ${ramType}, pero ${motherboard.name} solo admite ${motherboardMemory}.`,
        components: [ram.name, motherboard.name]
      }
    ];
  }

  if (ramSpecs && moboSpecs) {
    if (ramSpecs.modulesCount > moboSpecs.memorySlots) {
      return [
        {
          status: 'incompatible',
          title: 'Ranuras DIMM insuficientes',
          message: `El kit requiere ${ramSpecs.modulesCount} ranuras, pero la placa base solo cuenta con ${moboSpecs.memorySlots}.`,
          components: [ram.name, motherboard.name]
        }
      ];
    }

    if (ramSpecs.capacityGB > moboSpecs.maxMemoryCapacityGB) {
      return [
        {
          status: 'incompatible',
          title: 'Capacidad de RAM excede la placa base',
          message: `El kit es de ${ramSpecs.capacityGB} GB, superior al máximo de ${moboSpecs.maxMemoryCapacityGB} GB de la placa base.`,
          components: [ram.name, motherboard.name]
        }
      ];
    }

    if (ramSpecs.speedMTs > moboSpecs.maxMemorySpeedMTs) {
      return [
        {
          status: 'warning',
          title: 'Frecuencia de RAM por encima del límite de la placa',
          message: `El kit opera a ${ramSpecs.speedMTs} MT/s y la placa base especifica hasta ${moboSpecs.maxMemorySpeedMTs} MT/s (operará ajustado a menor frecuencia).`,
          components: [ram.name, motherboard.name]
        }
      ];
    }

    return [
      {
        status: 'compatible',
        title: 'Memoria RAM y placa base compatibles',
        message: `Coinciden en ${ramType} (${ramSpecs.modulesCount}/${moboSpecs.memorySlots} ranuras, ${ramSpecs.speedMTs} MT/s dentro del soporte hasta ${moboSpecs.maxMemorySpeedMTs} MT/s).`,
        components: [ram.name, motherboard.name]
      }
    ];
  }

  return [
    {
      status: 'compatible',
      title: 'Tipo de memoria compatible',
      message: `La memoria RAM y la placa base utilizan ${ramType}.`,
      components: [ram.name, motherboard.name]
    }
  ];
}

// ==========================================
// VALIDAR REFRIGERACIÓN Y CPU
// ==========================================

export function validateCoolerCpu(
  cooler: InventoryComponent | undefined,
  cpu: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!cooler || !cpu) return [];

  const coolerSpecs = asCoolerSpecs(cooler);
  const cpuSpecs = asCpuSpecs(cpu);
  if (!coolerSpecs || !cpuSpecs) return [];

  const socketSupported = coolerSpecs.supportedSockets.some(
    (s) => s.trim().toLowerCase() === cpuSpecs.socket.trim().toLowerCase()
  );

  if (!socketSupported) {
    return [
      {
        status: 'incompatible',
        title: 'Disipador incompatible con el socket de la CPU',
        message: `${cooler.name} no lista soporte para el socket ${cpuSpecs.socket} requerido por ${cpu.name}.`,
        components: [cooler.name, cpu.name]
      }
    ];
  }

  if (cpuSpecs.maxPowerDrawWatts > coolerSpecs.maxTdpSupportWatts) {
    return [
      {
        status: 'warning',
        title: 'Margen térmico justo bajo carga máxima',
        message: `${cpu.name} puede alcanzar hasta ${cpuSpecs.maxPowerDrawWatts} W en turbo máximo, por encima de los ${coolerSpecs.maxTdpSupportWatts} W sostenidos recomendados para ${cooler.name}. Se recomienda refrigeración líquida de 360 mm para cargas sostenidas.`,
        components: [cooler.name, cpu.name]
      }
    ];
  }

  return [
    {
      status: 'compatible',
      title: 'Refrigeración adecuada para la CPU',
      message: `${cooler.name} es compatible con socket ${cpuSpecs.socket} y disipa hasta ${coolerSpecs.maxTdpSupportWatts} W (CPU máx. ${cpuSpecs.maxPowerDrawWatts} W).`,
      components: [cooler.name, cpu.name]
    }
  ];
}

// ==========================================
// VALIDAR REFRIGERACIÓN Y ALTURA DE RAM
// ==========================================

export function validateCoolerRam(
  cooler: InventoryComponent | undefined,
  ram: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!cooler || !ram) return [];

  const coolerSpecs = asCoolerSpecs(cooler);
  const ramSpecs = asRamSpecs(ram);
  if (!coolerSpecs || !ramSpecs) return [];

  if (coolerSpecs.coolingType === 'Air' && coolerSpecs.ramClearanceMm !== null) {
    if (ramSpecs.heightMm > coolerSpecs.ramClearanceMm) {
      return [
        {
          status: 'warning',
          title: 'Interferencia de altura entre disipador de aire y RAM',
          message: `Los módulos ${ram.name} miden ${ramSpecs.heightMm} mm de alto, superando la holgura de ${coolerSpecs.ramClearanceMm} mm en doble ventilador de ${cooler.name}. Deberás elevar o retirar el ventilador frontal.`,
          components: [cooler.name, ram.name]
        }
      ];
    }

    return [
      {
        status: 'compatible',
        title: 'Holgura física RAM y disipador correcta',
        message: `Los módulos (${ramSpecs.heightMm} mm) caben dentro de la holgura de ${coolerSpecs.ramClearanceMm} mm de ${cooler.name}.`,
        components: [cooler.name, ram.name]
      }
    ];
  }

  return [
    {
      status: 'compatible',
      title: 'Sin interferencia física con la RAM',
      message: `El bloque de bomba AIO de ${cooler.name} deja libres las ranuras para módulos de ${ramSpecs.heightMm} mm.`,
      components: [cooler.name, ram.name]
    }
  ];
}

// ==========================================
// VALIDAR ALMACENAMIENTO Y PLACA BASE
// ==========================================

export function validateStorageMotherboard(
  storage: InventoryComponent | undefined,
  motherboard: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!storage || !motherboard) return [];

  const storageSpecs = asStorageSpecs(storage);
  const moboSpecs = asMoboSpecs(motherboard);
  if (!storageSpecs || !moboSpecs) return [];

  if (storageSpecs.storageType === 'NVMe') {
    if (moboSpecs.m2SlotsTotal <= 0) {
      return [
        {
          status: 'incompatible',
          title: 'Sin ranuras M.2 disponibles',
          message: `${motherboard.name} no dispone de ranuras M.2 para instalar ${storage.name}.`,
          components: [storage.name, motherboard.name]
        }
      ];
    }

    if (storageSpecs.interface.includes('5.0') && moboSpecs.m2Gen5Slots === 0) {
      return [
        {
          status: 'warning',
          title: 'SSD PCIe 5.0 limitado a velocidad PCIe 4.0',
          message: `${storage.name} es PCIe 5.0, pero ${motherboard.name} solo incluye ranuras M.2 PCIe 4.0; funcionará correctamente pero a velocidad Gen4.`,
          components: [storage.name, motherboard.name]
        }
      ];
    }

    if (storageSpecs.includesHeatsink) {
      return [
        {
          status: 'warning',
          title: 'Verificar disipador M.2 integrado',
          message: `${storage.name} incluye disipador propio; revisa si requiere retirar la cubierta térmica M.2 de ${motherboard.name}.`,
          components: [storage.name, motherboard.name]
        }
      ];
    }

    return [
      {
        status: 'compatible',
        title: 'Almacenamiento NVMe M.2 compatible',
        message: `${storage.name} (${storageSpecs.formFactor}) encaja en las ${moboSpecs.m2SlotsTotal} ranuras M.2 de ${motherboard.name} sin interferir con sus disipadores.`,
        components: [storage.name, motherboard.name]
      }
    ];
  }

  if (moboSpecs.sataPorts <= 0) {
    return [
      {
        status: 'incompatible',
        title: 'Sin puertos SATA disponibles',
        message: `${motherboard.name} no cuenta con puertos SATA para ${storage.name}.`,
        components: [storage.name, motherboard.name]
      }
    ];
  }

  return [
    {
      status: 'compatible',
      title: 'Almacenamiento SATA compatible',
      message: `${motherboard.name} dispone de ${moboSpecs.sataPorts} puertos SATA 6 Gb/s para conectar ${storage.name}.`,
      components: [storage.name, motherboard.name]
    }
  ];
}

// ==========================================
// VALIDAR GPU CON FUENTE Y PLACA BASE
// ==========================================

export function validateGpuCompatibility(
  gpu: InventoryComponent | undefined,
  motherboard: InventoryComponent | undefined,
  psu: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!gpu) return [];

  const gpuSpecs = asGpuSpecs(gpu);
  if (!gpuSpecs) return [];

  const results: CompatibilityResult[] = [];

  if (motherboard) {
    const moboSpecs = asMoboSpecs(motherboard);
    if (moboSpecs) {
      results.push({
        status: 'compatible',
        title: 'Interfaz PCIe x16 compatible',
        message: `${gpu.name} (${gpuSpecs.pcieInterface}) es totalmente compatible con el puerto PCIe ${moboSpecs.pcieX16Version} x16 de ${motherboard.name}.`,
        components: [gpu.name, motherboard.name]
      });
    }
  }

  if (psu) {
    const psuSpecs = asPsuSpecs(psu);
    if (psuSpecs) {
      if (psuSpecs.capacityWatts < gpuSpecs.recommendedPsuWatts) {
        results.push({
          status: 'warning',
          title: 'Fuente por debajo de la recomendación de la GPU',
          message: `El fabricante recomienda mínimo ${gpuSpecs.recommendedPsuWatts} W para ${gpu.name}, y ${psu.name} ofrece ${psuSpecs.capacityWatts} W.`,
          components: [gpu.name, psu.name]
        });
      }

      if (gpuSpecs.requires12Vhpwr && !psuSpecs.hasNative12Vhpwr) {
        results.push({
          status: 'warning',
          title: 'Requiere adaptador de alimentación 12VHPWR',
          message: `${gpu.name} usa conector de 16 pines 12VHPWR, pero ${psu.name} (${psuSpecs.atxStandard}) no trae cable nativo; deberás usar el adaptador a PCIe 8-pin incluido con la tarjeta.`,
          components: [gpu.name, psu.name]
        });
      } else if (gpuSpecs.requires12Vhpwr && psuSpecs.hasNative12Vhpwr) {
        results.push({
          status: 'compatible',
          title: 'Cable nativo 12VHPWR / 12V-2x6 disponible',
          message: `${psu.name} (${psuSpecs.atxStandard}) alimenta directamente a ${gpu.name} sin adaptadores.`,
          components: [gpu.name, psu.name]
        });
      } else {
        results.push({
          status: 'compatible',
          title: 'Conectores PCIe compatibles',
          message: `${psu.name} dispone de ${psuSpecs.pcie8PinCount} conectores PCIe 8-pin para los ${gpuSpecs.powerConnectors} de ${gpu.name}.`,
          components: [gpu.name, psu.name]
        });
      }
    }
  }

  return results;
}

// ==========================================
// VALIDAR CONECTORES EPS ENTRE PSU Y PLACA
// ==========================================

export function validatePsuMotherboard(
  psu: InventoryComponent | undefined,
  motherboard: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!psu || !motherboard) return [];

  const psuSpecs = asPsuSpecs(psu);
  const moboSpecs = asMoboSpecs(motherboard);
  if (!psuSpecs || !moboSpecs) return [];

  if (moboSpecs.cpuPowerConnectors.includes('2x 8-pin') && psuSpecs.eps8PinCpuCount < 2) {
    return [
      {
        status: 'warning',
        title: 'Conectores EPS de CPU limitados',
        message: `${motherboard.name} dispone de ${moboSpecs.cpuPowerConnectors}, mientras que ${psu.name} ofrece ${psuSpecs.eps8PinCpuCount} conector EPS.`,
        components: [psu.name, motherboard.name]
      }
    ];
  }

  return [
    {
      status: 'compatible',
      title: 'Conectores EPS de placa base cubiertos',
      message: `${psu.name} cuenta con ${psuSpecs.eps8PinCpuCount} conectores EPS 8-pin para ${moboSpecs.cpuPowerConnectors} de ${motherboard.name}.`,
      components: [psu.name, motherboard.name]
    }
  ];
}

// ==========================================
// VALIDAR DIMENSIONES CONTRA GABINETE (O REFERENCIA 3D)
// ==========================================

export function validateCaseConstraints(
  selectedProducts: Partial<Record<ComponentId, InventoryComponent | null | undefined>>
): CompatibilityResult[] {
  const results: CompatibilityResult[] = [];

  const caseItem = selectedProducts.case ?? undefined;
  const caseSpecs = asCaseSpecs(caseItem);

  const limits = caseSpecs
    ? {
        name: caseItem!.name,
        supportedFormFactors: caseSpecs.supportedFormFactors as readonly string[],
        maxGpuLengthMm: caseSpecs.maxGpuLengthMm,
        maxAirCoolerHeightMm: caseSpecs.maxAirCoolerHeightMm,
        supportedRadiatorSizesMm: caseSpecs.supportedRadiatorSizesMm,
        maxRadiatorThicknessMm: caseSpecs.maxRadiatorThicknessMm,
        maxPsuLengthMm: caseSpecs.maxPsuLengthMm,
        supportedPsuFormFactors: caseSpecs.supportedPsuFormFactors as readonly string[]
      }
    : {
        name: CASE_REFERENCE_LIMITS.name,
        supportedFormFactors: CASE_REFERENCE_LIMITS.supportedFormFactors as readonly string[],
        maxGpuLengthMm: CASE_REFERENCE_LIMITS.maxGpuLengthMm,
        maxAirCoolerHeightMm: CASE_REFERENCE_LIMITS.maxAirCoolerHeightMm,
        supportedRadiatorSizesMm: CASE_REFERENCE_LIMITS.supportedRadiatorSizesMm,
        maxRadiatorThicknessMm: CASE_REFERENCE_LIMITS.recommendedTopRadiatorThicknessMm,
        maxPsuLengthMm: CASE_REFERENCE_LIMITS.maxPsuLengthMm,
        supportedPsuFormFactors: ['ATX', 'SFX', 'SFX-L'] as readonly string[]
      };

  const motherboard = selectedProducts.motherboard ?? undefined;
  const moboSpecs = asMoboSpecs(motherboard);
  if (caseItem && caseSpecs && motherboard && moboSpecs) {
    if (!limits.supportedFormFactors.includes(moboSpecs.formFactor)) {
      results.push({
        status: 'incompatible',
        title: 'Formato de placa base incompatible con el gabinete',
        message: `${motherboard.name} es formato ${moboSpecs.formFactor}, pero ${caseItem.name} solo admite ${limits.supportedFormFactors.join(', ')}.`,
        components: [caseItem.name, motherboard.name]
      });
    } else {
      results.push({
        status: 'compatible',
        title: 'Formato de placa base compatible con el gabinete',
        message: `${caseItem.name} soporta placas ${moboSpecs.formFactor} como ${motherboard.name}.`,
        components: [caseItem.name, motherboard.name]
      });
    }
  }

  const gpu = selectedProducts.gpu ?? undefined;
  const gpuSpecs = asGpuSpecs(gpu);
  if (gpu && gpuSpecs) {
    if (gpuSpecs.lengthMm > limits.maxGpuLengthMm) {
      results.push({
        status: 'incompatible',
        title: 'GPU excede el largo máximo del gabinete',
        message: `${gpu.name} mide ${gpuSpecs.lengthMm} mm y supera el máximo de ${limits.maxGpuLengthMm} mm de ${limits.name}.`,
        components: caseItem ? [caseItem.name, gpu.name] : [gpu.name]
      });
    } else if (caseItem) {
      results.push({
        status: 'compatible',
        title: 'Largo de GPU compatible con el gabinete',
        message: `${gpu.name} (${gpuSpecs.lengthMm} mm) cabe dentro de los ${limits.maxGpuLengthMm} mm disponibles en ${caseItem.name}.`,
        components: [caseItem.name, gpu.name]
      });
    }
  }

  const cooler = selectedProducts.cooler ?? undefined;
  const coolerSpecs = asCoolerSpecs(cooler);
  if (cooler && coolerSpecs) {
    if (coolerSpecs.coolingType === 'Air' && coolerSpecs.heightMm !== null) {
      if (coolerSpecs.heightMm > limits.maxAirCoolerHeightMm) {
        results.push({
          status: 'incompatible',
          title: 'Disipador de aire demasiado alto para el gabinete',
          message: `${cooler.name} mide ${coolerSpecs.heightMm} mm y excede los ${limits.maxAirCoolerHeightMm} mm admitidos por ${limits.name}.`,
          components: caseItem ? [caseItem.name, cooler.name] : [cooler.name]
        });
      } else if (caseItem) {
        results.push({
          status: 'compatible',
          title: 'Altura de disipador compatible con el gabinete',
          message: `${cooler.name} (${coolerSpecs.heightMm} mm) entra dentro del límite de ${limits.maxAirCoolerHeightMm} mm de ${caseItem.name}.`,
          components: [caseItem.name, cooler.name]
        });
      }
    }

    if (coolerSpecs.coolingType === 'AIO' && coolerSpecs.radiatorSizeMm !== null) {
      if (!limits.supportedRadiatorSizesMm.includes(coolerSpecs.radiatorSizeMm)) {
        results.push({
          status: 'incompatible',
          title: 'Radiador AIO no soportado por el gabinete',
          message: `El radiador de ${coolerSpecs.radiatorSizeMm} mm de ${cooler.name} no cabe en ${limits.name} (soporta ${limits.supportedRadiatorSizesMm.join(', ')} mm).`,
          components: caseItem ? [caseItem.name, cooler.name] : [cooler.name]
        });
      } else if (
        coolerSpecs.radiatorThicknessMm !== null &&
        coolerSpecs.radiatorThicknessMm > limits.maxRadiatorThicknessMm
      ) {
        results.push({
          status: caseItem ? 'incompatible' : 'warning',
          title: caseItem
            ? 'Grosor de radiador excede el soporte del gabinete'
            : 'Radiador extragrueso: verificar holgura superior',
          message: `${cooler.name} tiene un radiador de ${coolerSpecs.radiatorThicknessMm} mm, por encima de los ${limits.maxRadiatorThicknessMm} mm máximos recomendados en ${limits.name}.`,
          components: caseItem ? [caseItem.name, cooler.name] : [cooler.name]
        });
      } else if (caseItem) {
        results.push({
          status: 'compatible',
          title: 'Radiador AIO compatible con el gabinete',
          message: `${caseItem.name} admite radiadores de ${coolerSpecs.radiatorSizeMm} mm (grosor ${coolerSpecs.radiatorThicknessMm ?? 27} mm <= ${limits.maxRadiatorThicknessMm} mm).`,
          components: [caseItem.name, cooler.name]
        });
      }
    }
  }

  const psu = selectedProducts.psu ?? undefined;
  const psuSpecs = asPsuSpecs(psu);
  if (psu && psuSpecs) {
    if (!limits.supportedPsuFormFactors.includes(psuSpecs.formFactor)) {
      results.push({
        status: 'incompatible',
        title: 'Formato de PSU incompatible con el gabinete',
        message: `${psu.name} es formato ${psuSpecs.formFactor}, pero ${limits.name} admite ${limits.supportedPsuFormFactors.join(', ')}.`,
        components: caseItem ? [caseItem.name, psu.name] : [psu.name]
      });
    } else if (psuSpecs.lengthMm > limits.maxPsuLengthMm) {
      results.push({
        status: 'incompatible',
        title: 'Fuente de poder demasiado larga para el gabinete',
        message: `${psu.name} mide ${psuSpecs.lengthMm} mm y supera el espacio máximo de ${limits.maxPsuLengthMm} mm de ${limits.name}.`,
        components: caseItem ? [caseItem.name, psu.name] : [psu.name]
      });
    } else if (caseItem) {
      results.push({
        status: 'compatible',
        title: 'Dimensiones de PSU compatibles con el gabinete',
        message: `${psu.name} (${psuSpecs.lengthMm} mm) cabe dentro del límite de ${limits.maxPsuLengthMm} mm de ${caseItem.name}.`,
        components: [caseItem.name, psu.name]
      });
    } else if (psuSpecs.lengthMm >= 200) {
      results.push({
        status: 'warning',
        title: 'Fuente de largo extendido',
        message: `${psu.name} mide ${psuSpecs.lengthMm} mm; confirma suficiente margen en la cámara trasera del gabinete para los cables modulares.`,
        components: [psu.name]
      });
    }
  }

  const storage = selectedProducts.storage ?? undefined;
  const storageSpecs = asStorageSpecs(storage);
  if (caseItem && caseSpecs && storage && storageSpecs && storageSpecs.formFactor === '2.5"') {
    if (caseSpecs.driveBays25Count < 1) {
      results.push({
        status: 'incompatible',
        title: 'Sin bahías de 2.5" disponibles en el gabinete',
        message: `${storage.name} requiere una bahía de 2.5", pero ${caseItem.name} no reporta bahías dedicadas.`,
        components: [caseItem.name, storage.name]
      });
    } else {
      results.push({
        status: 'compatible',
        title: 'Bahía de 2.5" disponible en el gabinete',
        message: `${caseItem.name} cuenta con ${caseSpecs.driveBays25Count} bahías de 2.5" para instalar ${storage.name}.`,
        components: [caseItem.name, storage.name]
      });
    }
  }

  if (caseItem && caseSpecs && caseSpecs.includedFansCount === 0 && !selectedProducts.fans) {
    results.push({
      status: 'warning',
      title: 'Gabinete sin ventiladores incluidos',
      message: `${caseItem.name} no incluye ventiladores de fábrica. Se recomienda agregar un kit de ventiladores para asegurar el flujo de aire.`,
      components: [caseItem.name]
    });
  }

  return results;
}

// ==========================================
// VALIDAR KIT DE VENTILADORES
// ==========================================

export function validateFansCompatibility(
  fans: InventoryComponent | undefined,
  caseItem: InventoryComponent | undefined,
  cooler: InventoryComponent | undefined,
  psu: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!fans) return [];

  const fansSpecs = asFansSpecs(fans);
  if (!fansSpecs) return [];

  const results: CompatibilityResult[] = [];

  if (caseItem) {
    const caseSpecs = asCaseSpecs(caseItem);
    if (caseSpecs) {
      const maxSlotsForSize =
        fansSpecs.fanSizeMm === 120 ? caseSpecs.maxFans120Count : caseSpecs.maxFans140Count;

      if (maxSlotsForSize <= 0) {
        results.push({
          status: 'incompatible',
          title: 'Tamaño de ventiladores no soportado por el gabinete',
          message: `${caseItem.name} no dispone de anclajes para ventiladores de ${fansSpecs.fanSizeMm} mm.`,
          components: [fans.name, caseItem.name]
        });
      } else if (fansSpecs.quantity > maxSlotsForSize) {
        results.push({
          status: 'incompatible',
          title: 'El kit excede la capacidad de ventiladores del gabinete',
          message: `El kit incluye ${fansSpecs.quantity} ventiladores de ${fansSpecs.fanSizeMm} mm, pero ${caseItem.name} admite máximo ${maxSlotsForSize}.`,
          components: [fans.name, caseItem.name]
        });
      } else {
        const coolerSpecs = asCoolerSpecs(cooler);
        const radiatorOccupied120 =
          coolerSpecs?.coolingType === 'AIO' && coolerSpecs.radiatorSizeMm
            ? coolerSpecs.radiatorSizeMm === 360
              ? 3
              : coolerSpecs.radiatorSizeMm === 240
              ? 2
              : 0
            : 0;

        if (
          fansSpecs.fanSizeMm === 120 &&
          radiatorOccupied120 > 0 &&
          fansSpecs.quantity + radiatorOccupied120 > caseSpecs.maxFans120Count
        ) {
          results.push({
            status: 'warning',
            title: 'Espacio ajustado entre kit de ventiladores y radiador AIO',
            message: `${caseItem.name} admite hasta ${caseSpecs.maxFans120Count} ventiladores de 120 mm en total; entre el radiador de ${coolerSpecs!.radiatorSizeMm} mm (${radiatorOccupied120} espacios) y este kit (${fansSpecs.quantity}) se excede el total y alguno quedará sin instalar o de repuesto.`,
            components: cooler ? [fans.name, caseItem.name, cooler.name] : [fans.name, caseItem.name]
          });
        } else {
          results.push({
            status: 'compatible',
            title: 'Ventiladores compatibles con el gabinete',
            message: `${caseItem.name} admite hasta ${maxSlotsForSize} ventiladores de ${fansSpecs.fanSizeMm} mm (kit de ${fansSpecs.quantity} unidad${fansSpecs.quantity > 1 ? 'es' : ''}).`,
            components: [fans.name, caseItem.name]
          });
        }
      }
    }
  }

  if (fansSpecs.includesController && psu) {
    const psuSpecs = asPsuSpecs(psu);
    if (psuSpecs) {
      if (psuSpecs.sataPowerCount < 1) {
        results.push({
          status: 'warning',
          title: 'Verificar alimentación SATA del controlador RGB/PWM',
          message: `El controlador incluido en ${fans.name} requiere 1 conector de alimentación SATA desde ${psu.name}.`,
          components: [fans.name, psu.name]
        });
      } else {
        results.push({
          status: 'compatible',
          title: 'Alimentación del controlador de ventiladores cubierta',
          message: `${psu.name} dispone de ${psuSpecs.sataPowerCount} conectores SATA para alimentar el controlador incluido de ${fans.name}.`,
          components: [fans.name, psu.name]
        });
      }
    }
  }

  return results;
}

// ==========================================
// OBTENER POTENCIA DE LA FUENTE
// ==========================================

export function getPowerSupplyCapacity(
  psu: InventoryComponent | undefined
): number | undefined {
  if (!psu) return undefined;

  const structuredCapacity = asPsuSpecs(psu)?.capacityWatts;
  if (structuredCapacity && structuredCapacity > 0) {
    return structuredCapacity;
  }

  const possibleLabels = [
    'Potencia',
    'Potencia nominal',
    'Potencia máxima',
    'Wattage',
    'Power'
  ];

  for (const label of possibleLabels) {
    const value = getSpec(psu, label);
    if (value) {
      const match = value.match(/(\d{3,4})\s*W/i);
      if (match) {
        return Number(match[1]);
      }
    }
  }

  return undefined;
}

// ==========================================
// VALIDAR COMPONENTES Y FUENTE DE ALIMENTACIÓN
// ==========================================

export function validatePowerSupply(
  selectedComponents: (InventoryComponent | null | undefined)[],
  psu: InventoryComponent | undefined
): CompatibilityResult[] {
  if (!psu) return [];

  const components = selectedComponents.filter(
    (component): component is InventoryComponent =>
      component !== null && component !== undefined
  );

  if (components.length === 0) return [];

  const psuCapacity = getPowerSupplyCapacity(psu);

  if (!psuCapacity || psuCapacity <= 0) {
    return [
      {
        status: 'warning',
        title: 'Potencia de la fuente no verificada',
        message:
          'No se pudo identificar la potencia nominal de la fuente de alimentación.',
        components: [psu.name]
      }
    ];
  }

  const totalConsumption = components.reduce(
    (total, component) => total + (Number.isFinite(component.powerDrawWatts) ? component.powerDrawWatts : 0),
    0
  );

  // Margen recomendado del 20%
  const recommendedPower = totalConsumption * 1.2;

  const componentNames = [
    ...components.map((item) => item.name),
    psu.name
  ];

  const hasCpu = components.some((c) => c.componentId === 'cpu');
  const hasGpu = components.some((c) => c.componentId === 'gpu');

  if (totalConsumption > psuCapacity) {
    return [
      {
        status: 'incompatible',
        title: 'Potencia de la fuente insuficiente',
        message: `El consumo estimado es de ${Math.ceil(totalConsumption)} W, pero la fuente entrega ${psuCapacity} W. Necesitas una fuente de mayor capacidad.`,
        components: componentNames
      }
    ];
  }

  if (!hasCpu || !hasGpu) {
    return [
      {
        status: 'warning',
        title: 'Potencia parcial suficiente (faltan piezas clave)',
        message: `Con las piezas actuales el consumo estimado es de ${Math.ceil(totalConsumption)} W frente a ${psuCapacity} W disponibles, pero aún falta seleccionar ${!hasCpu && !hasGpu ? 'CPU y GPU' : !hasCpu ? 'CPU' : 'GPU'} para validar la carga real del sistema.`,
        components: componentNames
      }
    ];
  }

  if (recommendedPower > psuCapacity) {
    return [
      {
        status: 'warning',
        title: 'Fuente de alimentación con poco margen',
        message: `El consumo estimado es de ${Math.ceil(totalConsumption)} W y la fuente ofrece ${psuCapacity} W. Funciona, pero no alcanza el margen recomendado del 20% (${Math.ceil(recommendedPower)} W).`,
        components: componentNames
      }
    ];
  }

  return [
    {
      status: 'compatible',
      title: 'Potencia de la fuente suficiente',
      message: `El consumo estimado es de ${Math.ceil(totalConsumption)} W frente a ${psuCapacity} W disponibles (mantiene margen ≥ 20%).`,
      components: componentNames
    }
  ];
}

// ==========================================
// EVALUACIÓN GLOBAL DEL ENSAMBLE
// ==========================================

const STATUS_PRIORITY: Record<CompatibilityStatus, number> = {
  incompatible: 0,
  warning: 1,
  compatible: 2
};

export function evaluateBuildCompatibility(
  selectedProducts: Record<ComponentId, InventoryComponent | null>
): CompatibilityResult[] {
  const cpu = selectedProducts.cpu ?? undefined;
  const gpu = selectedProducts.gpu ?? undefined;
  const ram = selectedProducts.ram ?? undefined;
  const motherboard = selectedProducts.motherboard ?? undefined;
  const psu = selectedProducts.psu ?? undefined;
  const storage = selectedProducts.storage ?? undefined;
  const cooler = selectedProducts.cooler ?? undefined;
  const caseItem = selectedProducts.case ?? undefined;
  const fans = selectedProducts.fans ?? undefined;

  const results: CompatibilityResult[] = [
    ...validateCpuMotherboard(cpu, motherboard),
    ...validateCpuRam(cpu, ram),
    ...validateRamMotherboard(ram, motherboard),
    ...validateCoolerCpu(cooler, cpu),
    ...validateCoolerRam(cooler, ram),
    ...validateStorageMotherboard(storage, motherboard),
    ...validateGpuCompatibility(gpu, motherboard, psu),
    ...validatePsuMotherboard(psu, motherboard),
    ...validateCaseConstraints(selectedProducts),
    ...validateFansCompatibility(fans, caseItem, cooler, psu),
    ...validatePowerSupply([cpu, gpu, ram, motherboard, storage, cooler, caseItem, fans], psu)
  ];

  return results.sort(
    (a, b) => STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status]
  );
}

// Evalúa cómo quedaría un candidato del catálogo frente a las demás piezas ya elegidas
export function evaluateCandidateCompatibility(
  selectedProducts: Record<ComponentId, InventoryComponent | null>,
  candidate: InventoryComponent
): { status: CompatibilityStatus | null; summary: string | null } {
  const simulated: Record<ComponentId, InventoryComponent | null> = {
    ...selectedProducts,
    [candidate.componentId]: candidate
  };

  const relevantResults = evaluateBuildCompatibility(simulated).filter((r) =>
    r.components.includes(candidate.name)
  );

  if (relevantResults.length === 0) {
    return { status: null, summary: null };
  }

  const worst = relevantResults[0];
  return {
    status: worst.status,
    summary: worst.title
  };
}
