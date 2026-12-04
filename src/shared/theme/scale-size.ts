// Ancho de referencia del diseño.
const REFERENCE_WIDTH = 390;
// Teléfonos pequeños (~320 pt) no bajan de aquí; tabletas no suben de aquí.
const MIN_FACTOR = 0.9;
const MAX_FACTOR = 1.15;

export function scaleSize(base: number, screenWidth: number): number {
  const rawFactor = screenWidth / REFERENCE_WIDTH;
  const factor = Math.min(MAX_FACTOR, Math.max(MIN_FACTOR, rawFactor));
  return Math.round(base * factor);
}
