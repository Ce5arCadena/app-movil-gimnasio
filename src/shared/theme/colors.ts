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
