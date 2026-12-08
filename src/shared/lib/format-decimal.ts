const DECIMAL_SEPARATOR = ',';

/** Una cifra decimal con coma: 74.5 -> "74,5"; 72 -> "72,0". */
export function formatDecimal(value: number): string {
  return value.toFixed(1).replace('.', DECIMAL_SEPARATOR);
}
