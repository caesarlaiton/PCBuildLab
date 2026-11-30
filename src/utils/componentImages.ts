import componentImages from 'virtual:component-images';

/**
 * Resuelve la ruta real de una imagen de componente buscando por su nombre base
 * dentro de `public/images/components/`, permitiendo cualquier extensión soportada
 * (.png, .webp, .avif, .jpg, .jpeg, .jfif, .svg) sin modificar `inventoryData.ts`.
 */
export function resolveComponentImage(imageUrl?: string | null): string | undefined {
  if (!imageUrl) return undefined;

  const cleanUrl = imageUrl.split('?')[0].split('#')[0];
  const fileName = cleanUrl.split('/').pop() || '';
  const lastDot = fileName.lastIndexOf('.');
  const baseName = (lastDot > 0 ? fileName.slice(0, lastDot) : fileName).toLowerCase();

  return componentImages[baseName] || imageUrl;
}
