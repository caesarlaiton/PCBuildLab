import React, { useState } from 'react';
import { Gauge, Sparkles, Cpu, MonitorPlay } from 'lucide-react';
import { ComponentId, InventoryComponent } from '../../types';
import {
  analyzeBottleneck,
  BottleneckSeverity,
  Resolution,
  RESOLUTIONS,
  RESOLUTION_LABELS,
  SEVERITY_LABELS
} from '../../utils/bottleneck';
import { playSelectSound } from '../../utils/audio';

interface BottleneckAnalysisProps {
  cpu: InventoryComponent | null;
  gpu: InventoryComponent | null;
  onSelectSlot: (id: ComponentId) => void;
  onAskAI?: (prompt: string) => void;
}

const SEVERITY_STYLES: Record<BottleneckSeverity, { badge: string; bar: string }> = {
  balanced: { badge: 'bg-emerald-50 text-emerald-800 border-emerald-200', bar: 'bg-emerald-600' },
  mild: { badge: 'bg-amber-50 text-amber-800 border-amber-200', bar: 'bg-amber-500' },
  moderate: { badge: 'bg-orange-50 text-orange-800 border-orange-200', bar: 'bg-orange-500' },
  severe: { badge: 'bg-red-50 text-red-800 border-red-200', bar: 'bg-red-600' }
};

export const BottleneckAnalysis: React.FC<BottleneckAnalysisProps> = ({
  cpu,
  gpu,
  onSelectSlot,
  onAskAI
}) => {
  const [resolution, setResolution] = useState<Resolution>('1440p');
  const result = analyzeBottleneck(cpu, gpu, resolution);

  return (
    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
          <Gauge className="w-3.5 h-3.5 text-slate-700" />
          Cuello de botella CPU-GPU
        </span>
        {result && (
          <span
            className={`px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold ${SEVERITY_STYLES[result.severity].badge}`}
          >
            {SEVERITY_LABELS[result.severity]}
          </span>
        )}
      </div>

      {!cpu || !gpu ? (
        <div className="text-[11px] text-slate-600 space-y-2">
          <p>Elige un procesador y una tarjeta gráfica para estimar si están equilibrados.</p>
          <div className="flex gap-2">
            {!cpu && (
              <button
                type="button"
                onClick={() => {
                  playSelectSound();
                  onSelectSlot('cpu');
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-[10px] font-mono font-bold text-slate-800 cursor-pointer"
              >
                <Cpu className="w-3 h-3" /> Elegir CPU
              </button>
            )}
            {!gpu && (
              <button
                type="button"
                onClick={() => {
                  playSelectSound();
                  onSelectSlot('gpu');
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-[10px] font-mono font-bold text-slate-800 cursor-pointer"
              >
                <MonitorPlay className="w-3 h-3" /> Elegir GPU
              </button>
            )}
          </div>
        </div>
      ) : !result ? (
        <p className="text-[11px] text-slate-600">
          No hay datos de rendimiento para esta combinación de CPU y GPU.
        </p>
      ) : (
        <>
          {/* Selector de resolución */}
          <div className="grid grid-cols-3 gap-1 p-0.5 bg-slate-200/70 rounded-lg">
            {RESOLUTIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  playSelectSound();
                  setResolution(r);
                }}
                className={`py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                  resolution === r
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {RESOLUTION_LABELS[r]}
              </button>
            ))}
          </div>

          {/* Barras comparativas */}
          {(() => {
            const max = Math.max(result.cpuIndex, result.gpuIndex);
            const rows = [
              { key: 'cpu', label: 'CPU', name: cpu.name, value: result.cpuIndex },
              { key: 'gpu', label: 'GPU', name: gpu.name, value: result.gpuIndex }
            ] as const;
            return (
              <div className="space-y-1.5">
                {rows.map((row) => {
                  const isLimiting = result.limitedBy === row.key;
                  return (
                    <div key={row.key} className="space-y-0.5">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="font-bold text-slate-800 truncate pr-2">
                          {row.label} · {row.name}
                        </span>
                        <span className={isLimiting ? 'font-black text-slate-950' : 'text-slate-500'}>
                          {isLimiting ? 'LIMITA' : 'margen'}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            isLimiting ? SEVERITY_STYLES[result.severity].bar : 'bg-slate-400'
                          }`}
                          style={{ width: `${Math.round((row.value / max) * 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}

          <p className="text-[11px] leading-relaxed text-slate-700">
            <strong className="font-mono text-slate-950">{result.percent}%</strong> · {result.message}
          </p>
          {result.recommendation && (
            <p className="text-[11px] leading-relaxed text-slate-600 border-l-2 border-slate-300 pl-2">
              {result.recommendation}
            </p>
          )}

          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/80">
            <span className="text-[9px] font-mono text-slate-400">
              Estimación orientativa basada en benchmarks medios.
            </span>
            {onAskAI && (
              <button
                type="button"
                onClick={() => {
                  playSelectSound();
                  onAskAI(
                    `Explícame el cuello de botella entre mi ${cpu.name} y mi ${gpu.name} a ${RESOLUTION_LABELS[resolution]} y qué me recomiendas.`
                  );
                }}
                className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-white text-[10px] font-mono font-bold cursor-pointer transition-all"
              >
                <Sparkles className="w-3 h-3" /> Explicar con NEXUS-AI
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};
