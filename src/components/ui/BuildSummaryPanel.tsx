import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  FileDown,
  Loader2,
  Trash2,
  Zap,
  ShieldCheck
} from 'lucide-react';
import { ComponentId, InventoryComponent } from '../../types';
import {
  CompatibilityResult,
  getPowerSupplyCapacity
} from '../../utils/compatibility';
import { playSelectSound } from '../../utils/audio';
import { ProductThumbnail } from './ProductThumbnail';
import { BottleneckAnalysis } from './BottleneckAnalysis';

interface BuildSummaryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedComponentId: ComponentId | null;
  selectedProducts: Record<ComponentId, InventoryComponent | null>;
  compatibilityResults: CompatibilityResult[];
  onSelectSlot: (id: ComponentId) => void;
  onRemoveProduct: (id: ComponentId) => void;
  onExportPdf: () => Promise<void>;
  onAskAI?: (prompt: string) => void;
}

const SLOTS: { id: ComponentId; label: string; shortLabel: string }[] = [
  { id: 'cpu', label: 'Procesador', shortLabel: 'CPU' },
  { id: 'motherboard', label: 'Placa Base', shortLabel: 'MOBO' },
  { id: 'ram', label: 'Memoria RAM', shortLabel: 'RAM' },
  { id: 'gpu', label: 'Tarjeta Gráfica', shortLabel: 'GPU' },
  { id: 'storage', label: 'Almacenamiento', shortLabel: 'SSD' },
  { id: 'cooler', label: 'Refrigeración', shortLabel: 'COOLER' },
  { id: 'psu', label: 'Fuente de Poder', shortLabel: 'PSU' },
  { id: 'case', label: 'Gabinete', shortLabel: 'CASE' },
  { id: 'fans', label: 'Ventiladores', shortLabel: 'FANS' }
];

export const BuildSummaryPanel: React.FC<BuildSummaryPanelProps> = ({
  isOpen,
  onClose,
  selectedComponentId,
  selectedProducts,
  compatibilityResults,
  onSelectSlot,
  onRemoveProduct,
  onExportPdf,
  onAskAI
}) => {
  const [exporting, setExporting] = useState(false);

  if (!isOpen) return null;

  const selectedCount = Object.values(selectedProducts).filter(Boolean).length;
  const totalWatts = Object.values(selectedProducts).reduce(
    (sum, prod) => sum + (prod?.powerDrawWatts || 0),
    0
  );
  const psu = selectedProducts.psu ?? undefined;
  const psuCapacity = getPowerSupplyCapacity(psu);
  const recommendedPsuWatts = Math.ceil(totalWatts * 1.2);
  const psuLoadPercent =
    psuCapacity && psuCapacity > 0
      ? Math.min(100, Math.round((totalWatts / psuCapacity) * 100))
      : 0;

  const incompatibleCount = compatibilityResults.filter(
    (r) => r.status === 'incompatible'
  ).length;
  const warningCount = compatibilityResults.filter(
    (r) => r.status === 'warning'
  ).length;

  const handleExport = async () => {
    if (selectedCount === 0 || exporting) return;
    playSelectSound();
    setExporting(true);
    try {
      await onExportPdf();
    } finally {
      setExporting(false);
    }
  };

  return (
    // Igual que el panel derecho: solo la tarjeta captura clics, no el relleno que pisa la cabecera.
    <aside className="fixed inset-y-0 left-0 z-30 w-full sm:w-[360px] md:w-[390px] p-3 pt-[74px] pb-[78px] pointer-events-none flex flex-col">
      <div
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        className="h-full pointer-events-auto glass-panel rounded-2xl flex flex-col overflow-hidden shadow-2xl border border-slate-300/80"
      >
        {/* Cabecera */}
        <div className="p-3 px-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/90">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-slate-950 text-white">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-slate-950">
                Resumen del Ensamble
              </h2>
              <p className="text-[10px] font-mono text-slate-500">
                {selectedCount} de {SLOTS.length} componentes elegidos
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playSelectSound();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 transition-all cursor-pointer"
            title="Ocultar resumen"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Contenido desplazable */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-white/95">
          {/* Bloque energético y progreso */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                Progreso del equipo
              </span>
              <span className="text-xs font-mono font-black text-slate-950">
                {Math.round((selectedCount / SLOTS.length) * 100)}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-slate-950 transition-all duration-500"
                style={{ width: `${(selectedCount / SLOTS.length) * 100}%` }}
              />
            </div>

            <div className="pt-1 border-t border-slate-200/80 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-mono font-bold text-slate-700">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  Consumo estimado
                </span>
                <span className="font-mono font-black text-slate-950">
                  {totalWatts} W
                  {psuCapacity ? ` / ${psuCapacity} W` : ''}
                </span>
              </div>

              {psuCapacity ? (
                <>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        totalWatts > psuCapacity
                          ? 'bg-red-600'
                          : recommendedPsuWatts > psuCapacity
                          ? 'bg-amber-500'
                          : 'bg-emerald-600'
                      }`}
                      style={{ width: `${psuLoadPercent}%` }}
                    />
                  </div>
                  <p className="text-[10px] font-mono text-slate-500 flex justify-between">
                    <span>Carga PSU: {psuLoadPercent}%</span>
                    <span>Margen +20%: {recommendedPsuWatts} W</span>
                  </p>
                </>
              ) : (
                <p className="text-[10px] font-mono text-slate-500">
                  PSU mínima recomendada (+20%):{' '}
                  <strong className="text-slate-800">{recommendedPsuWatts} W</strong>
                </p>
              )}
            </div>
          </div>

          {/* Análisis de cuello de botella CPU-GPU */}
          <BottleneckAnalysis
            cpu={selectedProducts.cpu}
            gpu={selectedProducts.gpu}
            onSelectSlot={onSelectSlot}
            onAskAI={onAskAI}
          />

          {/* Lista de los 7 slots */}
          <div className="space-y-2">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
              Piezas configuradas
            </h3>

            <div className="space-y-1.5">
              {SLOTS.map((slot) => {
                const product = selectedProducts[slot.id];
                const isFocused = selectedComponentId === slot.id;
                const itemIssues = product
                  ? compatibilityResults.filter((r) =>
                      r.components.includes(product.name)
                    )
                  : [];
                const hasError = itemIssues.some(
                  (r) => r.status === 'incompatible'
                );
                const hasWarn = itemIssues.some((r) => r.status === 'warning');

                return (
                  <div
                    key={slot.id}
                    className={`group flex items-center gap-2.5 p-2 rounded-xl border transition-all ${
                      isFocused
                        ? 'bg-slate-950 text-white border-slate-950 shadow-md'
                        : product
                        ? 'bg-white border-slate-200 hover:border-slate-400'
                        : 'bg-slate-50/70 border-dashed border-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        playSelectSound();
                        onSelectSlot(slot.id);
                      }}
                      className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
                    >
                      <div
                        className={`w-10 h-10 rounded-lg shrink-0 flex items-center justify-center overflow-hidden border ${
                          isFocused
                            ? 'bg-white/10 border-white/20'
                            : 'bg-slate-100 border-slate-200'
                        }`}
                      >
                        <ProductThumbnail
                          src={product?.imageUrl}
                          alt={product?.name || slot.label}
                          iconClassName={`w-4 h-4 ${
                            isFocused ? 'text-slate-300' : 'text-slate-400'
                          }`}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[9px] font-mono font-bold uppercase tracking-wider ${
                              isFocused ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {slot.shortLabel}
                          </span>
                          {hasError && (
                            <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" title="Incompatible" />
                          )}
                          {!hasError && hasWarn && (
                            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" title="Advertencia" />
                          )}
                        </div>

                        <p
                          className={`text-xs font-bold truncate ${
                            isFocused
                              ? 'text-white'
                              : product
                              ? 'text-slate-900'
                              : 'text-slate-400 font-medium'
                          }`}
                        >
                          {product ? product.name : `Seleccionar ${slot.label}`}
                        </p>

                        {product && (
                          <p
                            className={`text-[10px] truncate ${
                              isFocused ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {product.componentId === 'psu' || product.componentId === 'case'
                              ? product.subtitle
                              : `${product.powerDrawWatts} W · ${product.subtitle}`}
                          </p>
                        )}
                      </div>
                    </button>

                    {product && (
                      <button
                        type="button"
                        onClick={() => {
                          playSelectSound();
                          onRemoveProduct(slot.id);
                        }}
                        title={`Quitar ${product.name}`}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
                          isFocused
                            ? 'text-slate-300 hover:text-white hover:bg-white/10'
                            : 'text-slate-400 hover:text-red-600 hover:bg-red-50'
                        }`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Diagnóstico global de compatibilidad */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
                Diagnóstico de compatibilidad
              </h3>
              {compatibilityResults.length > 0 && (
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold">
                  {incompatibleCount > 0 && (
                    <span className="text-red-600">{incompatibleCount} error</span>
                  )}
                  {warningCount > 0 && (
                    <span className="text-amber-600">{warningCount} alerta</span>
                  )}
                  {incompatibleCount === 0 && warningCount === 0 && (
                    <span className="text-emerald-600">Todo OK</span>
                  )}
                </div>
              )}
            </div>

            {compatibilityResults.length === 0 ? (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 leading-relaxed">
                Selecciona al menos dos componentes relacionados (por ejemplo CPU + Placa base) para ver las verificaciones cruzadas aquí.
              </div>
            ) : (
              <div className="space-y-2">
                {compatibilityResults.map((result, idx) => {
                  const style =
                    result.status === 'incompatible'
                      ? {
                          box: 'bg-red-50 border-red-200',
                          icon: 'text-red-600',
                          title: 'text-red-800',
                          msg: 'text-red-700'
                        }
                      : result.status === 'warning'
                      ? {
                          box: 'bg-amber-50 border-amber-200',
                          icon: 'text-amber-600',
                          title: 'text-amber-800',
                          msg: 'text-amber-700'
                        }
                      : {
                          box: 'bg-emerald-50 border-emerald-200',
                          icon: 'text-emerald-600',
                          title: 'text-emerald-800',
                          msg: 'text-emerald-700'
                        };

                  return (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-xl border space-y-1 ${style.box}`}
                    >
                      <div className="flex items-center gap-1.5">
                        {result.status === 'compatible' ? (
                          <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${style.icon}`} />
                        ) : (
                          <AlertCircle className={`w-3.5 h-3.5 shrink-0 ${style.icon}`} />
                        )}
                        <p className={`text-[11px] font-bold ${style.title}`}>
                          {result.title}
                        </p>
                      </div>
                      <p className={`text-[11px] leading-snug ${style.msg}`}>
                        {result.message}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Pie con acción de exportar PDF */}
        <div className="p-3 border-t border-slate-200 bg-slate-50/90">
          <button
            type="button"
            onClick={handleExport}
            disabled={selectedCount === 0 || exporting}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {exporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generando PDF...</span>
              </>
            ) : (
              <>
                <FileDown className="w-4 h-4" />
                <span>Exportar PDF</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
