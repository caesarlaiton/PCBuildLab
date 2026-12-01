import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  Zap,
  Send,
  Loader2,
  ChevronRight,
  ChevronLeft,
  Info,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Package,
  Trash2,
  Search
} from 'lucide-react';

import {
  PCComponentData,
  BuildPreset,
  InventoryComponent,
  ComponentId
} from '../../types';

import { useInventory } from '../../hooks/useInventory';
import { playSelectSound } from '../../utils/audio';

import {
  evaluateBuildCompatibility,
  evaluateCandidateCompatibility
} from '../../utils/compatibility';
import { resolveComponentImage } from '../../utils/componentImages';
import { ProductThumbnail } from './ProductThumbnail';

interface ComponentSidePanelProps {
  component: PCComponentData | null;
  onClose: () => void;
  activePreset: BuildPreset;
  onNavigateNext: () => void;
  onNavigatePrev: () => void;
  selectedProducts: Record<ComponentId, InventoryComponent | null>;
  onProductSelect: (product: InventoryComponent) => void;
  onProductRemove: (componentId: ComponentId) => void;
}

export const ComponentSidePanel: React.FC<ComponentSidePanelProps> = ({
  component,
  onClose,
  activePreset,
  onNavigateNext,
  onNavigatePrev,
  selectedProducts,
  onProductSelect,
  onProductRemove
}) => {
  const [explanation, setExplanation] = useState<string>('');
  const [loadingAI, setLoadingAI] = useState<boolean>(false);
  const [customQuestion, setCustomQuestion] = useState<string>('');
  const [aiSource, setAiSource] = useState<'default' | 'gemini'>('default');
  const [imageError, setImageError] = useState<boolean>(false);
  const [selectorOpen, setSelectorOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyCompatible, setOnlyCompatible] = useState<boolean>(false);

  const explanationCacheRef = React.useRef<
    Map<string, { explanation: string; source: 'default' | 'gemini' }>
  >(new Map());

  const { items: availableProducts, loading: loadingProducts } = useInventory(
    component?.id || null
  );

  const currentProduct = component
    ? selectedProducts[component.id]
    : null;

  const allCompatibilityResults = evaluateBuildCompatibility(selectedProducts);
  const compatibilityResults = currentProduct
    ? allCompatibilityResults.filter((r) =>
        r.components.includes(currentProduct.name)
      )
    : allCompatibilityResults;

  useEffect(() => {
    setCustomQuestion('');
    setSelectorOpen(false);
    setSearchQuery('');
    setOnlyCompatible(false);
    setImageError(false);
    setExplanation('');
    setAiSource('default');
  }, [component?.id]);

  const fetchGeminiExplanation = async (
    product: InventoryComponent,
    question?: string
  ) => {
    const cacheKey = `${product.id}::${activePreset}`;
    if (!question) {
      const cached = explanationCacheRef.current.get(cacheKey);
      if (cached) {
        setExplanation(cached.explanation);
        setAiSource(cached.source);
        return;
      }
    }

    try {
      setLoadingAI(true);

      const res = await fetch('/api/explain-component', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          componentId: product.componentId,
          componentName: product.name,
          referenceEdition: product.referenceEdition,
          preset: activePreset,
          userQuestion: question,
          specifications: product.detailedSpecs
        })
      });

      const data = await res.json();

      if (data.success && data.explanation) {
        const resolvedSource = (data.source || 'gemini') as 'default' | 'gemini';
        setExplanation(data.explanation);
        setAiSource(resolvedSource);
        if (!question) {
          explanationCacheRef.current.set(cacheKey, {
            explanation: data.explanation,
            source: resolvedSource
          });
        }
      } else if (question && data.error) {
        // Sin IA disponible: avisar al usuario en vez de ignorar su pregunta.
        setExplanation(`**NEXUS-AI no disponible:** ${data.error}`);
        setAiSource('default');
      }
    } catch (error) {
      console.error('Error al obtener la explicación de Gemini:', error);
    } finally {
      setLoadingAI(false);
    }
  };

  useEffect(() => {
    if (!currentProduct) {
      setExplanation('');
      setAiSource('default');
      setImageError(false);
      return;
    }

    setImageError(false);
    setExplanation(currentProduct.defaultExplanation);
    setAiSource('default');
    setCustomQuestion('');

    fetchGeminiExplanation(currentProduct);
  }, [currentProduct, activePreset]);

  const handleProductChange = (product: InventoryComponent) => {
    playSelectSound();
    onProductSelect(product);
    setImageError(false);
    setSelectorOpen(false);
  };

  const handleProductClear = () => {
    if (!component) return;
    playSelectSound();
    onProductRemove(component.id);
    setImageError(false);
    setSelectorOpen(false);
  };

  const handleCustomQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim() || !currentProduct) return;

    playSelectSound();
    fetchGeminiExplanation(currentProduct, customQuestion);
    setCustomQuestion('');
  };

  const formatText = (txt: string) => {
    const parts = txt.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className="font-extrabold text-slate-950">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  if (!component) return null;

  const filteredProducts = availableProducts.filter((product) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.subtitle.toLowerCase().includes(query) ||
      (product.referenceEdition || '').toLowerCase().includes(query);

    if (!matchesQuery) return false;

    if (onlyCompatible) {
      const preview = evaluateCandidateCompatibility(selectedProducts, product);
      if (preview.status === 'incompatible') return false;
    }

    return true;
  });

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed inset-y-0 right-0 z-30 w-full sm:w-[380px] md:w-[420px] p-3 pt-[74px] pb-[78px] pointer-events-auto flex flex-col justify-between opacity-95 hover:opacity-100 transition-opacity duration-300"
    >
      <div className="h-full glass-panel rounded-2xl flex flex-col overflow-hidden transition-all duration-300 shadow-2xl border border-slate-300/80">
        <div className="p-3 px-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/90">
          <div className="flex items-center gap-1.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                playSelectSound();
                onNavigatePrev();
              }}
              className="p-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 transition-all cursor-pointer"
              title="Componente anterior"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                playSelectSound();
                onNavigateNext();
              }}
              className="p-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 transition-all cursor-pointer"
              title="Siguiente componente"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <span className="text-[10px] uppercase tracking-widest text-slate-900 font-mono font-extrabold ml-1.5">
              {component.category}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              playSelectSound();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 hover:text-black transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-white/95">
          {!currentProduct ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="p-4 bg-slate-100 rounded-2xl">
                <Package className="w-12 h-12 text-slate-500" />
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-950">
                  Selecciona un componente
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-[260px] mx-auto">
                  Todavía no has elegido un producto para esta categoría. Explora el inventario y selecciona el componente que deseas incorporar a tu PC.
                </p>
              </div>

              <div className="w-full space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-mono uppercase tracking-widest font-bold text-slate-500 text-left">
                    Productos disponibles ({filteredProducts.length}/{availableProducts.length})
                  </p>
                  <button
                    type="button"
                    onClick={() => setOnlyCompatible((prev) => !prev)}
                    className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold border transition-colors cursor-pointer ${
                      onlyCompatible
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    Solo compatibles
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar por marca, modelo o spec..."
                    className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-500"
                  />
                </div>

                {loadingProducts ? (
                  <div className="py-4 flex items-center justify-center gap-2 text-xs font-mono text-slate-500">
                    <Loader2 className="w-4 h-4 animate-spin" /> Cargando catálogo...
                  </div>
                ) : filteredProducts.length === 0 ? (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
                    <p className="text-xs text-slate-500">
                      No hay productos que coincidan con el filtro actual.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setOnlyCompatible(false);
                      }}
                      className="text-[10px] font-mono font-bold text-slate-900 underline cursor-pointer"
                    >
                      Limpiar filtros
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredProducts.map((product) => {
                      const preview = evaluateCandidateCompatibility(selectedProducts, product);
                      return (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => handleProductChange(product)}
                          className="w-full p-2.5 flex items-center gap-3 text-left bg-white border border-slate-200 hover:border-slate-500 hover:bg-slate-50 rounded-xl transition-all cursor-pointer"
                        >
                          <div className="w-10 h-10 bg-slate-100 rounded-lg shrink-0 flex items-center justify-center overflow-hidden border border-slate-200">
                            <ProductThumbnail
                              src={product.imageUrl}
                              alt={product.name}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <p className="text-xs font-bold text-slate-900 truncate">
                                {product.name}
                              </p>
                            </div>
                            <p className="text-[10px] text-slate-500 truncate">
                              {product.subtitle}
                            </p>
                            {preview.status && (
                              <span
                                className={`inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold ${
                                  preview.status === 'incompatible'
                                    ? 'bg-red-50 text-red-700 border border-red-200'
                                    : preview.status === 'warning'
                                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                }`}
                              >
                                {preview.status === 'incompatible'
                                  ? 'Incompatible'
                                  : preview.status === 'warning'
                                  ? 'Advertencia'
                                  : 'Compatible'}
                              </span>
                            )}
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-600">
                    Seleccionar componente
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500 font-mono">
                      {availableProducts.length} disponibles
                    </span>
                    <button
                      type="button"
                      onClick={handleProductClear}
                      className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-[10px] font-mono font-bold transition-colors cursor-pointer"
                      title="Quitar componente seleccionado"
                    >
                      <Trash2 className="w-3 h-3" />
                      Quitar
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setSelectorOpen(!selectorOpen)}
                    className="w-full flex items-center justify-between gap-3 p-3 bg-white border border-slate-300 hover:border-slate-500 rounded-xl transition-all text-left cursor-pointer shadow-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 bg-slate-100 rounded-lg">
                        <Package className="w-5 h-5 text-slate-800" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-950 truncate">
                          {currentProduct.name}
                        </p>
                        <p className="text-[10px] text-slate-500 truncate">
                          {currentProduct.subtitle}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-600 transition-transform ${
                        selectorOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {selectorOpen && (
                    <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-white border border-slate-300 rounded-xl shadow-xl overflow-hidden max-h-72 flex flex-col">
                      <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 space-y-2 shrink-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[10px] uppercase tracking-widest font-mono font-bold text-slate-500">
                            Inventario ({filteredProducts.length}/{availableProducts.length})
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setOnlyCompatible((prev) => !prev)}
                              className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold border transition-colors cursor-pointer ${
                                onlyCompatible
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
                              }`}
                            >
                              Solo compatibles
                            </button>
                            <button
                              type="button"
                              onClick={handleProductClear}
                              className="flex items-center gap-1 text-[10px] font-mono font-bold text-red-600 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              Eliminar
                            </button>
                          </div>
                        </div>

                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Filtrar productos..."
                            className="w-full bg-white border border-slate-200 rounded-lg pl-7 pr-2.5 py-1 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-500"
                          />
                        </div>
                      </div>
                      <div className="overflow-y-auto">
                      {filteredProducts.length === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-500">
                          Sin coincidencias para el filtro actual.
                        </div>
                      ) : (
                        filteredProducts.map((product) => {
                        const preview = evaluateCandidateCompatibility(selectedProducts, product);
                        return (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => handleProductChange(product)}
                            className={`w-full p-3 flex items-center justify-between gap-2 text-left transition-colors border-b border-slate-100 last:border-0 ${
                              currentProduct.id === product.id
                                ? 'bg-slate-100'
                                : 'hover:bg-slate-50'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-slate-900 truncate">
                                {product.name}
                              </p>
                              <p className="text-[10px] text-slate-500 truncate">
                                {product.subtitle}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {preview.status && (
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold ${
                                    preview.status === 'incompatible'
                                      ? 'bg-red-50 text-red-700 border border-red-200'
                                      : preview.status === 'warning'
                                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  }`}
                                >
                                  {preview.status === 'incompatible'
                                    ? 'Incompatible'
                                    : preview.status === 'warning'
                                    ? 'Alerta'
                                    : 'OK'}
                                </span>
                              )}
                              {currentProduct.id === product.id && (
                                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                              )}
                            </div>
                          </button>
                        );
                      })
                      )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="inline-block px-2.5 py-1 rounded bg-black text-white text-[10px] font-mono font-bold tracking-widest uppercase mb-3">
                  ESPECIFICACIÓN DE {component.category.toUpperCase()}
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4">
                  {!imageError && resolveComponentImage(currentProduct.imageUrl) ? (
                    <img
                      src={resolveComponentImage(currentProduct.imageUrl)}
                      alt={currentProduct.name}
                      onError={() => setImageError(true)}
                      className="w-full h-40 object-contain"
                    />
                  ) : (
                    <div className="w-full h-40 flex flex-col items-center justify-center gap-2 text-slate-400">
                      <Package className="w-12 h-12" />
                      <span className="text-[10px] font-mono">
                        Imagen no disponible
                      </span>
                    </div>
                  )}
                </div>

                <h2 className="text-2xl font-black tracking-tight text-slate-950 mb-1">
                  {currentProduct.name}
                </h2>
                <p className="text-xs text-slate-600 italic">
                  {currentProduct.subtitle}
                </p>
                {currentProduct.referenceEdition && (
                  <p className="text-[11px] font-mono text-slate-500 mt-1">
                    Ref: {currentProduct.referenceEdition}
                  </p>
                )}
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-950 text-white">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-mono font-bold">
                      Consumo energético estimado
                    </p>
                    <p className="text-base font-mono text-slate-950 font-black">
                      {currentProduct.powerDrawWatts}W
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h3 className="text-xs font-mono font-bold text-slate-950 uppercase mb-3 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-black" />
                  Especificaciones técnicas
                </h3>

                <div className="space-y-2">
                  {currentProduct.detailedSpecs.map((spec, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between gap-3 py-1.5 px-3 rounded-lg text-xs ${
                        spec.highlight
                          ? 'bg-slate-200 text-slate-950 font-semibold'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="text-slate-600 font-medium">
                        {spec.label}
                      </span>
                      <span className="font-mono font-bold text-slate-950 text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-mono font-bold text-slate-950 uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Compatibilidad y recomendaciones
                </h3>

                {compatibilityResults.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600">
                      Resultado de compatibilidad del sistema
                    </h4>

                    {compatibilityResults.map((result, idx) => {
                      const statusStyles = {
                        compatible: {
                          container: 'bg-green-50 border-green-200',
                          icon: 'text-green-600',
                          title: 'text-green-800',
                          message: 'text-green-700'
                        },
                        warning: {
                          container: 'bg-amber-50 border-amber-200',
                          icon: 'text-amber-600',
                          title: 'text-amber-800',
                          message: 'text-amber-700'
                        },
                        incompatible: {
                          container: 'bg-red-50 border-red-200',
                          icon: 'text-red-600',
                          title: 'text-red-800',
                          message: 'text-red-700'
                        }
                      };

                      const styles = statusStyles[result.status];

                      return (
                        <div
                          key={idx}
                          className={`border rounded-xl p-3 space-y-2 ${styles.container}`}
                        >
                          <div className="flex items-center gap-2">
                            {result.status === 'compatible' ? (
                              <CheckCircle2 className={`w-4 h-4 shrink-0 ${styles.icon}`} />
                            ) : (
                              <AlertCircle className={`w-4 h-4 shrink-0 ${styles.icon}`} />
                            )}

                            <h4 className={`text-xs font-bold ${styles.title}`}>
                              {result.title}
                            </h4>
                          </div>

                          <p className={`text-xs leading-relaxed ${styles.message}`}>
                            {result.message}
                          </p>

                          <div className="flex flex-wrap gap-1">
                            {result.components.map((name, componentIdx) => (
                              <span
                                key={componentIdx}
                                className="text-[9px] px-2 py-1 rounded-md bg-white/70 border border-black/10 text-slate-700 font-medium"
                              >
                                {name}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="space-y-3">
                  {currentProduct.compatibilityNotes.map((note, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-slate-500 mt-0.5" />
                      <span className="leading-relaxed">
                        {note}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <h3 className="text-xs font-mono font-bold text-slate-950 uppercase tracking-wider">
                      Análisis de arquitectura Gemini
                    </h3>
                  </div>

                  <span className="text-[10px] bg-slate-200 text-slate-800 font-mono px-2 py-0.5 rounded border border-slate-300 font-semibold">
                    {aiSource === 'gemini' ? 'IA en tiempo real' : 'Datos locales'}
                  </span>
                </div>

                {loadingAI ? (
                  <div className="py-8 flex flex-col items-center justify-center gap-2 text-slate-700 text-xs font-mono">
                    <Loader2 className="w-6 h-6 animate-spin text-slate-950" />
                    <span>
                      Consultando red neuronal de hardware Gemini...
                    </span>
                  </div>
                ) : (
                  <div className="text-xs text-slate-700 leading-relaxed space-y-2">
                    {explanation.split('\n').map((line, idx) => {
                      if (line.startsWith('### ')) {
                        return (
                          <h4
                            key={idx}
                            className="text-xs font-bold text-slate-950 mt-3 mb-1 uppercase font-mono"
                          >
                            {formatText(line.replace('### ', ''))}
                          </h4>
                        );
                      }

                      if (line.startsWith('* ')) {
                        return (
                          <li
                            key={idx}
                            className="ml-4 list-disc text-slate-700"
                          >
                            {formatText(line.replace('* ', ''))}
                          </li>
                        );
                      }

                      return line ? (
                        <p key={idx}>
                          {formatText(line)}
                        </p>
                      ) : null;
                    })}
                  </div>
                )}

                <form
                  onSubmit={handleCustomQuestionSubmit}
                  className="pt-2 flex items-center gap-2"
                >
                  <input
                    type="text"
                    placeholder={`Pregunta a Gemini sobre ${currentProduct.name}...`}
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                    className="flex-1 bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-black font-sans"
                  />

                  <button
                    type="submit"
                    disabled={loadingAI || !customQuestion.trim()}
                    className="p-2.5 rounded-xl bg-slate-950 text-white font-bold hover:bg-slate-800 disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5 text-white" />
                  </button>
                </form>
              </div>

              <button
                onClick={() => {
                  playSelectSound();
                  fetchGeminiExplanation(
                    currentProduct,
                    '¿Cómo optimizo este componente en el armado de mi sistema?'
                  );
                }}
                disabled={loadingAI}
                className="w-full py-3.5 bg-black text-white font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-slate-800 transition-colors shadow-md cursor-pointer disabled:opacity-50"
              >
                Optimizar ajustes
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};