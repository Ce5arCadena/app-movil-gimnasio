// Única fuente de los colores. Para cambiar un color de la app, se cambia aquí.
const accent = {
  'accent-50': '#EAF6FF',
  'accent-200': '#BFE3FA',
  'accent-400': '#7FC4F2',
  'accent-600': '#3E8FD6',
  'accent-800': '#1E5A9C',
} as const;

const WHITE = '#FFFFFF';
const DARK_BG = '#10161F';

const lightColors = {
  ...accent,
  bg: '#F5F8FB',
  surface: WHITE,
  'surface-2': accent['accent-50'],
  ink: '#1F2937',
  'ink-soft': '#5B6B80',
  'ink-faint': '#627185',
  border: '#E1E9F0',
  success: '#157A54',
  warning: '#B45309',
  danger: '#DC2626',
  primary: accent['accent-800'],
  'primary-ink': WHITE,
  link: accent['accent-800'],
  focus: accent['accent-600'],
};

export type ColorToken = keyof typeof lightColors;

const darkColors: Record<ColorToken, string> = {
  ...accent,
  bg: DARK_BG,
  surface: '#1A2231',
  'surface-2': '#212C3F',
  ink: '#EDF1F7',
  'ink-soft': '#A3B1C6',
  'ink-faint': '#8696AD',
  border: '#2A3647',
  success: '#34C38F',
  warning: '#F59E0B',
  danger: '#F87171',
  primary: accent['accent-400'],
  'primary-ink': DARK_BG,
  link: accent['accent-400'],
  focus: accent['accent-600'],
};

export type ColorScheme = 'light' | 'dark';

export const colorsByScheme: Record<ColorScheme, Record<ColorToken, string>> = {
  light: lightColors,
  dark: darkColors,
};

// Roles derivados: reutilizan los colores de arriba, no añaden colores a la paleta.
export type ColorRole =
  'chart1' | 'chart2' | 'selBg' | 'selBorder' | 'passBadge' | 'modalScrim' | 'onAccentFixed';

// Nombre de color que cualquier componente puede pedir: token de la paleta o rol derivado.
export type ThemeColorName = ColorToken | ColorRole;

// El velo es DARK_BG al 45 % (0x73 = 115 de 255); no cambia con el esquema.
const MODAL_SCRIM = `${DARK_BG}73`;

export const roleColorsByScheme: Record<ColorScheme, Record<ColorRole, string>> = {
  light: {
    chart1: accent['accent-600'],
    chart2: accent['accent-400'],
    selBg: accent['accent-50'],
    selBorder: 'transparent',
    passBadge: lightColors.success,
    modalScrim: MODAL_SCRIM,
    // Blanco fijo sobre accent-800 (cabecera del pase y del login): no cambia con el esquema.
    onAccentFixed: WHITE,
  },
  dark: {
    chart1: accent['accent-600'],
    chart2: accent['accent-200'],
    selBg: darkColors['surface-2'],
    selBorder: accent['accent-600'],
    // El badge del pase vive sobre accent-800 en ambos esquemas: usa el verde del claro.
    passBadge: lightColors.success,
    modalScrim: MODAL_SCRIM,
    onAccentFixed: WHITE,
  },
};

export function isColorRole(name: ThemeColorName): name is ColorRole {
  return name in roleColorsByScheme.light;
}

// Negro de las sombras: no es un color de interfaz.
export const SHADOW_BLACK = '#000000';
