// Qué pestaña queda bajo la posición horizontal `x` (medida desde el borde izquierdo de la fila).
// Fuera de la fila devuelve la primera o la última pestaña.
export function tabIndexAt(x: number, itemWidth: number, itemCount: number): number {
  if (itemWidth <= 0 || itemCount <= 0) {
    return 0;
  }
  const index = Math.floor(x / itemWidth);
  return Math.min(Math.max(index, 0), itemCount - 1);
}
