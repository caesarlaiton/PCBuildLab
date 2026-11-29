import type {
  ComponentId,
  CoolerCompatibilitySpecs,
  CpuCompatibilitySpecs,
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
// VALIDAR DIMENSIONES CONTRA CHASIS 3D
// ==========================================

export function validateCaseConstraints(
  selectedProducts: Partial<Record<ComponentId, InventoryComponent | null | undefined>>
): CompatibilityResult[] {
  const results: CompatibilityResult[] = [];

  const gpu = selectedProducts.gpu ?? undefined;
  const gpuSpecs = asGpuSpecs(gpu);
  if (gpu && gpuSpecs && gpuSpecs.lengthMm > CASE_REFERENCE_LIMITS.maxGpuLengthMm) {
    results.push({
      status: 'incompatible',
      title: 'GPU excede el largo del chasis',
      message: `${gpu.name} mide ${gpuSpecs.lengthMm} mm y supera el máximo de ${CASE_REFERENCE_LIMITS.maxGpuLengthMm} mm del chasis de referencia.`,
      components: [gpu.name]
    });
  }

  const cooler = selectedProducts.cooler ?? undefined;
  const coolerSpecs = asCoolerSpecs(cooler);
  if (cooler && coolerSpecs) {
    if (
      coolerSpecs.coolingType === 'Air' &&
      coolerSpecs.heightMm !== null &&
      coolerSpecs.heightMm > CASE_REFERENCE_LIMITS.maxAirCoolerHeightMm
    ) {
      results.push({
        status: 'incompatible',
        title: 'Disipador demasiado alto para el chasis',
        message: `${cooler.name} mide ${coolerSpecs.heightMm} mm y excede los ${CASE_REFERENCE_LIMITS.maxAirCoolerHeightMm} mm disponibles.`,
        components: [cooler.name]
      });
    }

    if (
      coolerSpecs.coolingType === 'AIO' &&
      coolerSpecs.radiatorSizeMm !== null &&
      !CASE_REFERENCE_LIMITS.supportedRadiatorSizesMm.includes(coolerSpecs.radiatorSizeMm)
    ) {
      results.push({
        status: 'incompatible',
        title: 'Radiador AIO no soportado por el chasis',
        message: `El radiador de ${coolerSpecs.radiatorSizeMm} mm de ${cooler.name} no es compatible con los soportes (${CASE_REFERENCE_LIMITS.supportedRadiatorSizesMm.join(', ')} mm).`,
        components: [cooler.name]
      });
    } else if (
      coolerSpecs.coolingType === 'AIO' &&
      coolerSpecs.radiatorThicknessMm !== null &&
      coolerSpecs.radiatorThicknessMm > CASE_REFERENCE_LIMITS.recommendedTopRadiatorThicknessMm
    ) {
      results.push({
        status: 'warning',
        title: 'Radiador extragrueso: verificar holgura superior',
        message: `${cooler.name} posee un radiador de ${coolerSpecs.radiatorThicknessMm} mm de grosor; verifica la distancia superior respecto a los disipadores VRM de la placa base.`,
        components: [cooler.name]
      });
    }
  }

  const psu = selectedProducts.psu ?? undefined;
  const psuSpecs = asPsuSpecs(psu);
  if (psu && psuSpecs) {
    if (psuSpecs.lengthMm > CASE_REFERENCE_LIMITS.maxPsuLengthMm) {
      results.push({
        status: 'incompatible',
        title: 'Fuente de poder demasiado larga',
        message: `${psu.name} mide ${psuSpecs.lengthMm} mm y supera el espacio máximo de ${CASE_REFERENCE_LIMITS.maxPsuLengthMm} mm.`,
        components: [psu.name]
      });
    } else if (psuSpecs.lengthMm >= 200) {
      results.push({
        status: 'warning',
        title: 'Fuente de largo extendido',
        message: `${psu.name} mide ${psuSpecs.lengthMm} mm; confirma suficiente margen en la cámara trasera del gabinete para el doblado de cables modulares.`,
        components: [psu.name]
      });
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
    ...validatePowerSupply([cpu, gpu, ram, motherboard, storage, cooler], psu)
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
