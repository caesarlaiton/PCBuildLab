# PCBuildLab `v4.1a`

Simulador interactivo en 3D para configurar, validar y documentar el ensamblaje de una computadora de escritorio en tiempo real.

---

## ¿Qué es y cuál es la idea del proyecto?

**PCBuildLab** permite explorar los componentes internos de una PC mediante un visor 3D interactivo mientras el usuario selecciona piezas reales de un catálogo categorizado y verifica automáticamente si son compatibles entre sí antes de armar o adquirir el equipo.

> **Alcance de la demo 3D:** Los modelos 3D renderizados en la escena representan una arquitectura de referencia genérica (chasis panorámico de doble cámara y sus componentes principales) para ofrecer contexto espacial y vista explosionada. La selección específica de marcas/modelos, imágenes reales de producto, consumo eléctrico y validación técnica de compatibilidad se gestionan sobre el catálogo de inventario y el panel de resumen.

---

## Características principales

* **Visor 3D interactivo (`React Three Fiber` + `Three.js`):**
  * Navegación orbital libre, enfoque automático de cámara al seleccionar una categoría y botón dedicado para restablecer la vista sin perder las piezas elegidas.
  * Modo **Ensamblaje** y modo **Explosionado** con control deslizante (`Desglose`) que separa los componentes dentro o fuera del chasis.
  * Alternancia de visibilidad del chasis (`Case: ON/OFF`) y etiquetas 3D flotantes (`Tags: ON/OFF`) con miniatura del producto elegido e insignias de estado (`ERROR` / `ALERTA`).
* **Catálogo de 9 categorías (73 componentes registrados):**
  * `CPU`, `Placa Base`, `Memoria RAM`, `Tarjeta Gráfica`, `Almacenamiento`, `Refrigeración`, `Fuente de Poder`, `Gabinete (Case)` y `Kit de Ventiladores (Fans)`.
  * Buscador por marca/modelo/edición y filtro **"Solo compatibles"** en tiempo real dentro del panel de selección.
* **Motor de compatibilidad cruzada (`src/utils/compatibility.ts`):**
  * **CPU ↔ Placa Base:** verificación de socket (`LGA 1700`, `AM5`).
  * **CPU ↔ RAM y RAM ↔ Placa Base:** estándar (`DDR4` vs `DDR5`), cantidad de ranuras DIMM, capacidad máxima y frecuencia soportada.
  * **Refrigeración ↔ CPU y RAM:** sockets compatibles, capacidad térmica (W) frente al consumo turbo máximo de la CPU y holgura física en milímetros entre disipadores de aire y módulos RAM altos.
  * **Almacenamiento ↔ Placa Base / Gabinete:** ranuras M.2 NVMe (Gen3/Gen4/Gen5), puertos SATA, disipadores integrados y bahías de `2.5"`.
  * **GPU ↔ Placa Base y PSU:** interfaz PCIe x16, potencia recomendada por fabricante y validación de conector `12VHPWR / 12V-2x6` nativo frente a adaptadores `8-pin`.
  * **Gabinete y Ventiladores:** validación dinámica de formato de placa (`E-ATX`, `ATX`, `Micro-ATX`, `Mini-ITX`), largo máximo de GPU, altura de cooler de aire, tamaño y grosor de radiadores AIO, formato/largo de PSU y espacios disponibles para ventiladores de `120 mm` y `140 mm`.
  * **Consumo eléctrico y margen PSU:** suma de Watts de todos los componentes con verificación del margen recomendado del **+20%** y advertencia cuando faltan piezas clave (`CPU` / `GPU`).
* **Panel lateral de Resumen del Ensamble y Persistencia:**
  * Muestra el progreso (`X/9`), medidor de carga sobre la fuente de poder, listado rápido de los 9 slots con opción para quitar piezas individuales, diagnóstico completo de compatibilidad y guardado automático en `localStorage`.
* **Exportación a PDF (`jspdf`):**
  * Genera un reporte A4 (`PCBuildLab-Ensamble-YYYY-MM-DD.pdf`) con resumen energético, captura limpia de la escena 3D, tarjetas por cada pieza con su imagen de referencia y especificaciones clave, categorías pendientes y reporte detallado de compatibilidad.
* **Asistente de Hardware con IA (`NEXUS-AI`):**
  * Análisis técnico por componente con caché en memoria y chat contextual consciente de los componentes seleccionados y sus alertas de compatibilidad (integrado con la API de Gemini y modo de respaldo offline automático).
* **Resolución automática de imágenes:**
  * Plugin en Vite (`virtual:component-images`) que detecta automáticamente imágenes en `public/images/components/` en formato `.png`, `.webp`, `.avif`, `.jpg`, `.jpeg`, `.jfif` o `.svg` por nombre base, con respaldo visual si falta alguna imagen.

---

## Tecnologías utilizadas

### Frontend
* **React 19** + **TypeScript 5.8**
* **Vite 6** + **Tailwind CSS v4** (`@tailwindcss/vite`)
* **Three.js**, **@react-three/fiber** y **@react-three/drei** (renderizado 3D procedural)
* **jsPDF** (generación de reportes PDF en cliente)
* **Lucide React** (iconografía) y **Web Audio API** (efectos de sonido procedurales)

### Backend / Servidor
* **Node.js** + **Express** (`server.ts`)
* **@google/genai** (integración con Gemini para análisis de componentes y chat `NEXUS-AI`)
* **dotenv**, **tsx** (desarrollo) y **esbuild** (empaquetado de producción del servidor)

---

## Arquitectura del proyecto

```text
PCBuildLab/
├── public/
│   ├── favicon.svg
│   └── images/components/        # Imágenes de referencia por nombre base (.png/.webp/.avif/.jpg/.jfif)
├── src/
│   ├── components/
│   │   ├── 3d/                   # Escena 3D (PCScene), chasis, etiquetas y modelos procedurales
│   │   └── ui/                   # Header, BuildSummaryPanel, ComponentSidePanel, ControlBar, AIAssistantModal
│   ├── data/
│   │   ├── componentsData.ts     # Metadatos de las 9 categorías 3D y presets de referencia
│   │   └── inventoryData.ts      # Catálogo de 73 componentes con detailedSpecs y compatibilitySpecs
│   ├── hooks/
│   │   └── useInventory.ts       # Hook de carga del inventario por categoría
│   ├── services/
│   │   └── api.ts                # Capa de acceso al inventario (mock local / preparado para API REST)
│   ├── utils/
│   │   ├── audio.ts              # Sintetizador Web Audio para interacciones de UI
│   │   ├── compatibility.ts      # Motor de reglas de compatibilidad cruzada y evaluación de candidatos
│   │   ├── componentImages.ts    # Resolución de imágenes desde el módulo virtual de Vite
│   │   └── pdfExport.ts          # Generador de ficha técnica y reporte en PDF
│   ├── App.tsx                   # Estado global del ensamble, persistencia y layout responsive
│   ├── types.ts                  # Tipos e interfaces estrictas por categoría (CompatibilitySpecsMap)
│   ├── vite-env.d.ts             # Declaraciones de tipos de Vite y virtual:component-images
│   └── index.css                 # Configuración Tailwind v4 y utilidades visuales
├── server.ts                     # Servidor Express + middleware Vite (dev) / estáticos (prod) + API Gemini
├── vite.config.ts                # Configuración Vite + plugin pcbuildlab-component-images
├── tsconfig.json                 # Configuración TypeScript
└── package.json                  # Dependencias y scripts
```

### Flujo de funcionamiento
1. **Estado y persistencia (`App.tsx`):** mantiene `selectedProducts` (9 slots) sincronizado con `localStorage` (`pcbuildlab_selected_products_v1`), hidratando cada pieza desde `COMPONENT_INVENTORY`.
2. **Evaluación en tiempo real (`compatibility.ts`):** cada cambio en `selectedProducts` ejecuta `evaluateBuildCompatibility(selectedProducts)` y actualiza simultáneamente `BuildSummaryPanel`, `ControlBar`, las etiquetas de `PCScene` y los filtros/insignias previas de `ComponentSidePanel`.
3. **Asistencia IA (`server.ts`):**
   * `POST /api/explain-component`: genera un desglose técnico del componente usando sus especificaciones registradas.
   * `POST /api/hardware-assistant`: recibe el listado real del ensamble y las alertas actuales para responder consultas sobre el equipo armado.
   * Si no existe `GEMINI_API_KEY`, ambos endpoints devuelven respuestas de respaldo útiles sin interrumpir la aplicación.

---

## Puesta en marcha

### 1. Requisitos previos
* **Node.js** (v18 o superior recomendado)
* **npm**

### 2. Instalación de dependencias
```bash
npm install
```

### 3. Variables de entorno (opcional)
Crea un archivo `.env` en la raíz del proyecto si deseas habilitar respuestas en tiempo real con Gemini:
```env
GEMINI_API_KEY=tu_clave_de_api_gemini
```
> Si no configuras `GEMINI_API_KEY`, la aplicación funcionará normalmente en modo sin conexión para los módulos de IA.

### 4. Comandos disponibles

* **Modo desarrollo** (levanta Express + Vite HMR en el puerto `3000`):
  ```bash
  npm run dev
  ```
  Luego abre en tu navegador `http://localhost:3000`.

* **Verificación de tipos TypeScript:**
  ```bash
  npm run lint
  ```

* **Compilación para producción** (genera `dist/` para frontend y `dist/server.cjs` para el servidor):
  ```bash
  npm run build
  ```

* **Ejecutar build de producción:**
  ```bash
  NODE_ENV=production npm run start
  ```
  *(En PowerShell de Windows: `$env:NODE_ENV="production"; npm run start`)*

---

## Gestión de imágenes de componentes

Las imágenes del catálogo se almacenan en `public/images/components/` usando el nombre base del archivo definido en `inventoryData.ts`. Gracias al plugin `pcbuildlab-component-images` en `vite.config.ts`:
* Puedes guardar cada archivo en formato **`.png`, `.webp`, `.avif`, `.jpg`, `.jpeg`, `.jfif` o `.svg`** sin cambiar rutas en el código.
* Si aún no has agregado la imagen de un producto, la aplicación muestra un icono de respaldo (`Package`) en la interfaz y un recuadro `"Sin imagen"` en el PDF sin generar errores.

---

## Licencia

Consulta el archivo [LICENSE](LICENSE) incluido en el repositorio.
