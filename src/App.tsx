import React, { useEffect, useRef, useState } from 'react';
import {
  ComponentId,
  ViewMode,
  BuildPreset,
  InventoryComponent
} from './types';
import { COMPONENTS_DATA } from './data/componentsData';
import { COMPONENT_INVENTORY } from './data/inventoryData';
import { PCScene } from './components/3d/PCScene';
import { Header } from './components/ui/Header';
import { ComponentSidePanel } from './components/ui/ComponentSidePanel';
import { BuildSummaryPanel } from './components/ui/BuildSummaryPanel';
import { ControlBar } from './components/ui/ControlBar';
import { AIAssistantModal } from './components/ui/AIAssistantModal';
import { playExplodedSound, playSelectSound } from './utils/audio';
import { evaluateBuildCompatibility } from './utils/compatibility';
import { exportBuildToPdf } from './utils/pdfExport';

const STORAGE_KEY = 'pcbuildlab_selected_products_v1';

const EMPTY_BUILD: Record<ComponentId, InventoryComponent | null> = {
  cpu: null,
  gpu: null,
  ram: null,
  motherboard: null,
  psu: null,
  storage: null,
  cooler: null,
  case: null,
  fans: null
};

function loadSavedBuild(): Record<ComponentId, InventoryComponent | null> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_BUILD };
    const parsed = JSON.parse(raw) as Partial<Record<ComponentId, string | null>>;
    const hydrated: Record<ComponentId, InventoryComponent | null> = { ...EMPTY_BUILD };
    for (const slot of Object.keys(EMPTY_BUILD) as ComponentId[]) {
      const savedId = parsed?.[slot];
      if (savedId) {
        hydrated[slot] =
          COMPONENT_INVENTORY.find(
            (item) => item.id === savedId && item.componentId === slot
          ) || null;
      }
    }
    return hydrated;
  } catch {
    return { ...EMPTY_BUILD };
  }
}

export default function App() {
  const [selectedComponentId, setSelectedComponentId] = useState<ComponentId | null>(null);
  const [hoveredComponentId, setHoveredComponentId] = useState<ComponentId | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('standard');
  const [activePreset] = useState<BuildPreset>('gaming');
  const [showCase, setShowCase] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [explodedFactor, setExplodedFactor] = useState<number>(0);
  const [resetCameraTrigger, setResetCameraTrigger] = useState<number>(0);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState<boolean>(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const captureSceneRef = useRef<(() => string | null) | null>(null);

  // En pantallas < 1024px evita solapamiento entre resumen izquierdo y selector derecho
  const handleSelectComponentSlot = (id: ComponentId | null) => {
    setSelectedComponentId(id);
    if (id && typeof window !== 'undefined' && window.innerWidth < 1024) {
      setIsSummaryOpen(false);
    }
  };

  const handleToggleSummary = () => {
    setIsSummaryOpen((prev) => {
      const next = !prev;
      if (next && typeof window !== 'undefined' && window.innerWidth < 1024) {
        setSelectedComponentId(null);
      }
      return next;
    });
  };

  // Registro global de los productos seleccionados para cada componente (persistido en localStorage)
  const [selectedProducts, setSelectedProducts] = useState<
    Record<ComponentId, InventoryComponent | null>
  >(loadSavedBuild);

  useEffect(() => {
    try {
      const serialized = Object.fromEntries(
        Object.entries(selectedProducts).map(([slot, prod]) => [
          slot,
          prod?.id ?? null
        ])
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignorar errores de cuota de almacenamiento
    }
  }, [selectedProducts]);

  // Guardar el producto elegido por el usuario
  const handleProductSelect = (product: InventoryComponent) => {
    setSelectedProducts((prev) => ({
      ...prev,
      [product.componentId]: product
    }));
  };

  // Quitar el producto seleccionado de una categoría individual
  const handleProductRemove = (componentId: ComponentId) => {
    setSelectedProducts((prev) => ({
      ...prev,
      [componentId]: null
    }));
  };

  const selectedCount = Object.values(selectedProducts).filter(Boolean).length;
  const hasSelectedProducts = selectedCount > 0;
  const totalWatts = Object.values(selectedProducts).reduce(
    (sum, prod) => sum + (prod?.powerDrawWatts || 0),
    0
  );

  // Majear cambio de modo de vista
  const handleSetViewMode = (mode: ViewMode) => {
    setViewMode(mode);
    if (mode === 'exploded' && explodedFactor === 0) {
      setExplodedFactor(0.85);
      playExplodedSound(true);
    } else if (mode === 'standard') {
      setExplodedFactor(0);
      playExplodedSound(false);
    }
  };

  // Control deslizante de vista explosionada
  const handleExplodedFactorChange = (val: number) => {
    setExplodedFactor(val);
    if (val > 0.1 && viewMode !== 'exploded') {
      setViewMode('exploded');
    } else if (val <= 0.02 && viewMode === 'exploded') {
      setViewMode('standard');
    }
  };

  // Navegación entre componentes
  const activeComponentIndex = COMPONENTS_DATA.findIndex(
    (c) => c.id === selectedComponentId
  );

  const handleNavigateNext = () => {
    const nextIdx = (activeComponentIndex + 1) % COMPONENTS_DATA.length;
    handleSelectComponentSlot(COMPONENTS_DATA[nextIdx].id);
  };

  const handleNavigatePrev = () => {
    const prevIdx =
      (activeComponentIndex - 1 + COMPONENTS_DATA.length) %
      COMPONENTS_DATA.length;

    handleSelectComponentSlot(COMPONENTS_DATA[prevIdx].id);
  };

  const activeComponentData =
    COMPONENTS_DATA.find((c) => c.id === selectedComponentId) || null;

  // Cálculo de compatibilidad global
  const compatibilityResults = evaluateBuildCompatibility(selectedProducts);

  const handleExportPdf = async () => {
    let sceneImageDataUrl: string | null = null;
    try {
      if (captureSceneRef.current) {
        sceneImageDataUrl = captureSceneRef.current();
      } else {
        const canvas = document.querySelector('canvas');
        if (canvas) {
          sceneImageDataUrl = canvas.toDataURL('image/png');
        }
      }
    } catch {
      sceneImageDataUrl = null;
    }

    await exportBuildToPdf({
      selectedProducts,
      compatibilityResults,
      totalWatts,
      sceneImageDataUrl
    });
  };

  return (
    <div className="w-screen h-screen overflow-hidden cyber-grid font-sans relative select-none">
      <Header
        viewMode={viewMode}
        onSetViewMode={handleSetViewMode}
        showCase={showCase}
        onToggleCase={() => setShowCase((prev) => !prev)}
        showLabels={showLabels}
        onToggleLabels={() => setShowLabels((prev) => !prev)}
        isSummaryOpen={isSummaryOpen}
        onToggleSummary={handleToggleSummary}
        selectedCount={selectedCount}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
        hasSelectedProducts={hasSelectedProducts}
        onResetCamera={() => {
          setSelectedComponentId(null);
          setExplodedFactor(0);
          setViewMode('standard');
          setResetCameraTrigger((prev) => prev + 1);
        }}
        onClearBuild={() => {
          setSelectedComponentId(null);
          setSelectedProducts({ ...EMPTY_BUILD });
        }}
      />

      {/* Comparte con el canvas el estado de productos seleccionados para actualizar las etiquetas en tiempo real. */}
      <PCScene
        selectedComponentId={selectedComponentId}
        onSelectComponent={(id) => {
          handleSelectComponentSlot(id);
          if (id) playSelectSound();
        }}
        explodedFactor={explodedFactor}
        showCase={showCase}
        hoveredComponentId={hoveredComponentId}
        onHoverComponent={setHoveredComponentId}
        hideLabels={!showLabels || isAIAssistantOpen}
        resetCameraTrigger={resetCameraTrigger}
        captureSceneRef={captureSceneRef}
        compatibilityResults={compatibilityResults}
        selectedProducts={selectedProducts}
      />

      <BuildSummaryPanel
        isOpen={isSummaryOpen}
        onClose={() => setIsSummaryOpen(false)}
        selectedComponentId={selectedComponentId}
        selectedProducts={selectedProducts}
        compatibilityResults={compatibilityResults}
        onSelectSlot={(id) => {
          handleSelectComponentSlot(id);
          playSelectSound();
        }}
        onRemoveProduct={handleProductRemove}
        onExportPdf={handleExportPdf}
      />

      <ComponentSidePanel
        component={activeComponentData}
        activePreset={activePreset}
        selectedProducts={selectedProducts}
        onProductSelect={handleProductSelect}
        onProductRemove={handleProductRemove}
        onClose={() => setSelectedComponentId(null)}
        onNavigateNext={handleNavigateNext}
        onNavigatePrev={handleNavigatePrev}
      />

      <ControlBar
        selectedComponentId={selectedComponentId}
        onSelectComponent={(id) => {
          handleSelectComponentSlot(id);
          playSelectSound();
        }}
        explodedFactor={explodedFactor}
        onChangeExplodedFactor={handleExplodedFactorChange}
        selectedProducts={selectedProducts}
        compatibilityResults={compatibilityResults}
        isSummaryOpen={isSummaryOpen}
        onToggleSummary={handleToggleSummary}
      />

      <AIAssistantModal
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
        activeComponentId={selectedComponentId}
        activePreset={activePreset}
        selectedProducts={selectedProducts}
        compatibilityResults={compatibilityResults}
      />
    </div>
  );
}
