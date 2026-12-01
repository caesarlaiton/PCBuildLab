import { jsPDF } from 'jspdf';
import type { ComponentId, InventoryComponent } from '../types';
import { CompatibilityResult, getPowerSupplyCapacity } from './compatibility';
import { resolveComponentImage } from './componentImages';
import { analyzeAllResolutions, formatBottleneckLine } from './bottleneck';

interface ExportBuildPdfParams {
  selectedProducts: Record<ComponentId, InventoryComponent | null>;
  compatibilityResults: CompatibilityResult[];
  totalWatts: number;
  sceneImageDataUrl?: string | null;
}

const SLOT_ORDER: { id: ComponentId; label: string }[] = [
  { id: 'cpu', label: 'Procesador (CPU)' },
  { id: 'motherboard', label: 'Placa Base (Motherboard)' },
  { id: 'ram', label: 'Memoria RAM' },
  { id: 'gpu', label: 'Tarjeta Gráfica (GPU)' },
  { id: 'storage', label: 'Almacenamiento (SSD)' },
  { id: 'cooler', label: 'Refrigeración (Cooler)' },
  { id: 'psu', label: 'Fuente de Poder (PSU)' },
  { id: 'case', label: 'Gabinete (Case)' },
  { id: 'fans', label: 'Ventiladores (Fans)' }
];

interface LoadedImageInfo {
  dataUrl: string;
  width: number;
  height: number;
}

function loadImageAsDataUrl(url: string): Promise<LoadedImageInfo | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 256;
        canvas.height = img.naturalHeight || 256;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          width: canvas.width,
          height: canvas.height
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function getImageDimensions(dataUrl: string): Promise<{ width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

export async function exportBuildToPdf({
  selectedProducts,
  compatibilityResults,
  totalWatts,
  sceneImageDataUrl
}: ExportBuildPdfParams): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  const selectedEntries = SLOT_ORDER.filter((slot) => Boolean(selectedProducts[slot.id]));
  const missingEntries = SLOT_ORDER.filter((slot) => !selectedProducts[slot.id]);
  const psu = selectedProducts.psu ?? undefined;
  const psuCapacity = getPowerSupplyCapacity(psu);
  const recommendedWatts = Math.ceil(totalWatts * 1.2);

  const hasIncompatible = compatibilityResults.some((r) => r.status === 'incompatible');
  const hasWarning = compatibilityResults.some((r) => r.status === 'warning');
  const overallStatusLabel = hasIncompatible
    ? 'CON INCOMPATIBILIDADES'
    : hasWarning
    ? 'COMPATIBLE CON ADVERTENCIAS'
    : 'COMPATIBLE';

  // Precargar imágenes de referencia de los componentes seleccionados
  const imageEntries = await Promise.all(
    selectedEntries.map(async (slot) => {
      const product = selectedProducts[slot.id]!;
      const resolvedUrl = resolveComponentImage(product.imageUrl) || product.imageUrl;
      const img = await loadImageAsDataUrl(resolvedUrl);
      return [slot.id, img] as const;
    })
  );
  const imageMap = Object.fromEntries(imageEntries) as Partial<Record<ComponentId, LoadedImageInfo | null>>;

  // ==========================================
  // ENCABEZADO PRINCIPAL
  // ==========================================
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text('PCBUILDLAB', margin, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  doc.text('Ficha Técnica del Ensamble y Reporte de Compatibilidad', margin, 18.5);

  const nowStr = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  doc.setFontSize(8.5);
  doc.text(`Generado: ${nowStr}`, pageWidth - margin, 12, { align: 'right' });
  doc.text(`Piezas: ${selectedEntries.length}/${SLOT_ORDER.length}`, pageWidth - margin, 18.5, { align: 'right' });

  let cursorY = 35;

  // ==========================================
  // RESUMEN GENERAL + CAPTURA 3D DE REFERENCIA
  // ==========================================
  const summaryBoxHeight = sceneImageDataUrl ? 44 : 30;
  const leftWidth = sceneImageDataUrl ? contentWidth * 0.56 : contentWidth;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, cursorY, leftWidth, summaryBoxHeight, 2.5, 2.5, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('RESUMEN ENERGÉTICO Y DE ESTADO', margin + 4, cursorY + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`Componentes seleccionados: ${selectedEntries.length} de ${SLOT_ORDER.length}`, margin + 4, cursorY + 13.5);
  doc.text(`Consumo estimado total: ${totalWatts} W`, margin + 4, cursorY + 19);

  if (psuCapacity) {
    const loadPct = Math.round((totalWatts / psuCapacity) * 100);
    doc.text(
      `Fuente elegida: ${psuCapacity} W (${loadPct}% de carga | rec. ${recommendedWatts} W)`,
      margin + 4,
      cursorY + 24.5
    );
  } else {
    doc.text(
      `PSU mínima recomendada (+20%): ${recommendedWatts} W`,
      margin + 4,
      cursorY + 24.5
    );
  }

  // Badge de estado global
  const statusY = cursorY + (sceneImageDataUrl ? 31.5 : 25.5);
  if (hasIncompatible) {
    doc.setFillColor(254, 226, 226);
    doc.setTextColor(185, 28, 28);
  } else if (hasWarning) {
    doc.setFillColor(254, 243, 199);
    doc.setTextColor(180, 83, 9);
  } else {
    doc.setFillColor(209, 250, 229);
    doc.setTextColor(4, 120, 87);
  }
  if (sceneImageDataUrl) {
    doc.roundedRect(margin + 4, statusY, leftWidth - 8, 7.5, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(`Estado: ${overallStatusLabel}`, margin + 7, statusY + 5);
  }

  if (sceneImageDataUrl) {
    const imgBoxX = margin + leftWidth + 4;
    const imgBoxW = contentWidth - leftWidth - 4;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(imgBoxX, cursorY, imgBoxW, summaryBoxHeight, 2.5, 2.5, 'FD');

    const sceneDims = await getImageDimensions(sceneImageDataUrl);
    const maxW = imgBoxW - 4;
    const maxH = summaryBoxHeight - 9;
    if (sceneDims && sceneDims.width > 0 && sceneDims.height > 0) {
      const ratio = Math.min(maxW / sceneDims.width, maxH / sceneDims.height);
      const drawW = sceneDims.width * ratio;
      const drawH = sceneDims.height * ratio;
      const drawX = imgBoxX + (imgBoxW - drawW) / 2;
      const drawY = cursorY + 2 + (maxH - drawH) / 2;
      doc.addImage(sceneImageDataUrl, 'PNG', drawX, drawY, drawW, drawH);
    }

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(6.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'Vista 3D referencial del ensamblaje',
      imgBoxX + imgBoxW / 2,
      cursorY + summaryBoxHeight - 2.2,
      { align: 'center' }
    );
  }

  cursorY += summaryBoxHeight + 8;

  // ==========================================
  // ANÁLISIS DE CUELLO DE BOTELLA CPU-GPU
  // ==========================================
  const bottleneckResults = analyzeAllResolutions(selectedProducts.cpu, selectedProducts.gpu);
  if (bottleneckResults.length > 0) {
    const lineH = 5.5;
    const boxH = 11 + bottleneckResults.length * lineH;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(margin, cursorY, contentWidth, boxH, 2.5, 2.5, 'FD');

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('CUELLO DE BOTELLA CPU-GPU (ESTIMACIÓN)', margin + 4, cursorY + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    bottleneckResults.forEach((r, i) => {
      if (r.severity === 'severe') doc.setTextColor(185, 28, 28);
      else if (r.severity === 'moderate' || r.severity === 'mild') doc.setTextColor(180, 83, 9);
      else doc.setTextColor(4, 120, 87);
      doc.text(formatBottleneckLine(r), margin + 4, cursorY + 13 + i * lineH);
    });

    cursorY += boxH + 8;
  }

  // ==========================================
  // LISTADO DE COMPONENTES CON IMÁGENES
  // ==========================================
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('COMPONENTES SELECCIONADOS', margin, cursorY);
  cursorY += 4;

  const ensureSpace = (neededHeight: number) => {
    if (cursorY + neededHeight > pageHeight - 16) {
      doc.addPage();
      cursorY = 16;
    }
  };

  for (const slot of selectedEntries) {
    const product = selectedProducts[slot.id]!;
    const specsToShow = product.detailedSpecs.slice(0, 5);
    const cardHeight = Math.max(30, 16 + specsToShow.length * 4.2);

    ensureSpace(cardHeight + 4);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, cursorY, contentWidth, cardHeight, 2, 2, 'FD');

    // Recuadro de imagen de referencia
    const thumbSize = 24;
    const thumbX = margin + 3;
    const thumbY = cursorY + (cardHeight - thumbSize) / 2;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(thumbX, thumbY, thumbSize, thumbSize, 1.5, 1.5, 'FD');

    const loadedImg = imageMap[slot.id];
    if (loadedImg) {
      const innerPad = 2;
      const box = thumbSize - innerPad * 2;
      const ratio = Math.min(box / loadedImg.width, box / loadedImg.height);
      const w = loadedImg.width * ratio;
      const h = loadedImg.height * ratio;
      doc.addImage(
        loadedImg.dataUrl,
        'PNG',
        thumbX + (thumbSize - w) / 2,
        thumbY + (thumbSize - h) / 2,
        w,
        h
      );
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(148, 163, 184);
      doc.text('Sin imagen', thumbX + thumbSize / 2, thumbY + thumbSize / 2 + 1, {
        align: 'center'
      });
    }

    // Datos textuales a la derecha de la imagen
    const textX = thumbX + thumbSize + 4.5;
    const textWidth = contentWidth - thumbSize - 11;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    doc.text(slot.label.toUpperCase(), textX, cursorY + 5.2);

    // Consumo en Watts arriba a la derecha de la tarjeta
    const wattText =
      product.componentId === 'psu'
        ? 'Fuente'
        : product.componentId === 'case'
        ? 'Gabinete'
        : `${product.powerDrawWatts} W`;
    doc.text(wattText, margin + contentWidth - 4, cursorY + 5.2, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(product.name, textX, cursorY + 10.2);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    const subtitleText = product.referenceEdition || product.subtitle;
    doc.text(doc.splitTextToSize(subtitleText, textWidth)[0] || '', textX, cursorY + 14.3);

    // Especificaciones clave
    let specY = cursorY + 19;
    doc.setFontSize(7.5);
    for (const spec of specsToShow) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(71, 85, 105);
      const labelStr = `${spec.label}: `;
      doc.text(labelStr, textX, specY);
      const labelW = doc.getTextWidth(labelStr);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(15, 23, 42);
      const valLines = doc.splitTextToSize(spec.value, Math.max(30, textWidth - labelW));
      doc.text(valLines[0] || '', textX + labelW, specY);
      specY += 4.1;
    }

    cursorY += cardHeight + 3;
  }

  if (missingEntries.length > 0) {
    ensureSpace(14);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, cursorY, contentWidth, 11, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text(
      `Categorías pendientes (${missingEntries.length}): ${missingEntries.map((e) => e.label).join(', ')}`,
      margin + 4,
      cursorY + 6.8
    );
    cursorY += 15;
  }

  // ==========================================
  // REPORTE DETALLADO DE COMPATIBILIDAD
  // ==========================================
  cursorY += 3;
  ensureSpace(20);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('REPORTE DE COMPATIBILIDAD', margin, cursorY);
  cursorY += 4.5;

  if (compatibilityResults.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'Selecciona al menos dos componentes relacionados (por ejemplo, CPU + Placa base) para generar validaciones cruzadas.',
      margin,
      cursorY + 4
    );
  } else {
    for (const res of compatibilityResults) {
      const msgLines = doc.splitTextToSize(res.message, contentWidth - 10);
      const boxH = 10 + msgLines.length * 3.8;
      ensureSpace(boxH + 3);

      if (res.status === 'incompatible') {
        doc.setFillColor(254, 242, 242);
        doc.setDrawColor(254, 202, 202);
        doc.setTextColor(185, 28, 28);
      } else if (res.status === 'warning') {
        doc.setFillColor(255, 251, 235);
        doc.setDrawColor(253, 230, 138);
        doc.setTextColor(180, 83, 9);
      } else {
        doc.setFillColor(236, 253, 245);
        doc.setDrawColor(167, 243, 208);
        doc.setTextColor(4, 120, 87);
      }

      doc.roundedRect(margin, cursorY, contentWidth, boxH, 1.8, 1.8, 'FD');

      const tag =
        res.status === 'incompatible'
          ? '[INCOMPATIBLE]'
          : res.status === 'warning'
          ? '[ALERTA]'
          : '[OK]';

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text(`${tag} ${res.title}`, margin + 4, cursorY + 5.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(51, 65, 85);
      doc.text(msgLines, margin + 4, cursorY + 10);

      cursorY += boxH + 2.5;
    }
  }

  // Numeración de páginas en pie de página
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `PCBuildLab • Reporte referencial de compatibilidad`,
      margin,
      pageHeight - 7
    );
    doc.text(`Página ${i} de ${totalPages}`, pageWidth - margin, pageHeight - 7, {
      align: 'right'
    });
  }

  const fileDate = new Date().toISOString().slice(0, 10);
  doc.save(`PCBuildLab-Ensamble-${fileDate}.pdf`);
}
