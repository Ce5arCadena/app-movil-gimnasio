import { fontFamily } from './typography';

// Escala tipográfica por rol. Los tamaños respetan el texto dinámico del sistema
// hasta el multiplicador indicado, en vez de escalarse también por pantalla.
export const typeRole = {
  display: {
    fontSize: 64,
    // Poppins tiene ascendente alto: con lineHeight igual al tamaño iOS recorta el glifo.
    lineHeight: 76,
    fontFamily: fontFamily['sans-bold'],
    letterSpacing: -2.2,
  },
  metric: {
    fontSize: 44,
    lineHeight: 54,
    fontFamily: fontFamily['sans-bold'],
    letterSpacing: -1.3,
  },
  screenTitle: {
    fontSize: 30,
    lineHeight: 36,
    fontFamily: fontFamily['sans-bold'],
    letterSpacing: -0.6,
  },
  // Nombre de la persona en el encabezado del perfil.
  identityName: {
    fontSize: 24,
    lineHeight: 30,
    fontFamily: fontFamily['sans-bold'],
    letterSpacing: -0.5,
  },
  sectionTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontFamily: fontFamily['sans-semibold'],
    letterSpacing: 0,
  },
  cardTitle: {
    fontSize: 19,
    lineHeight: 25,
    fontFamily: fontFamily['sans-semibold'],
    letterSpacing: -0.2,
  },
  timeValue: {
    fontSize: 26,
    lineHeight: 32,
    fontFamily: fontFamily['sans-semibold'],
    letterSpacing: 0,
  },
  body: { fontSize: 16, lineHeight: 24, fontFamily: fontFamily.sans, letterSpacing: 0 },
  bodySm: { fontSize: 14, lineHeight: 20, fontFamily: fontFamily.sans, letterSpacing: 0 },
  // Texto principal de una fila de lista (valor de un dato, nombre de una acción).
  rowText: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: fontFamily['sans-medium'],
    letterSpacing: 0,
  },
  label: { fontSize: 13, lineHeight: 18, fontFamily: fontFamily['sans-medium'], letterSpacing: 0 },
  overline: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fontFamily['sans-semibold'],
    letterSpacing: 1,
  },
  caption: { fontSize: 12, lineHeight: 16, fontFamily: fontFamily.sans, letterSpacing: 0 },
  button: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fontFamily['sans-semibold'],
    letterSpacing: 0.1,
  },
  input: { fontSize: 16, lineHeight: 22, fontFamily: fontFamily.sans, letterSpacing: 0 },
  error: { fontSize: 13, lineHeight: 18, fontFamily: fontFamily['sans-medium'], letterSpacing: 0 },
  tab: { fontSize: 11, lineHeight: 14, fontFamily: fontFamily['sans-semibold'], letterSpacing: 0 },
} as const;

export type TypeRole = keyof typeof typeRole;

export const MAX_FONT_SIZE_MULTIPLIER = 2;
// Los números grandes (días, métricas) romperían la tarjeta si crecieran más.
export const MAX_FONT_SIZE_MULTIPLIER_LARGE = 1.3;

export function getMaxFontSizeMultiplier(role: TypeRole): number {
  const isLarge = role === 'display' || role === 'metric';
  return isLarge ? MAX_FONT_SIZE_MULTIPLIER_LARGE : MAX_FONT_SIZE_MULTIPLIER;
}
