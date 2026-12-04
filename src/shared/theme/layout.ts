// Espacios y radios (en puntos). Únicos valores de medida de la app.
export const space = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  // Área táctil mínima.
  touch: 44,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  full: 9999,
  field: 14,
  button: 18,
  card: 24,
  sheet: 32,
  // Hojas modales que nacen pegadas al borde inferior.
  sheetBottom: 36,
  pill: 22,
} as const;
