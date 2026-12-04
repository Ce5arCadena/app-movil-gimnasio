// Aquí solo van NOMBRES de token. Los valores viven en src/shared/theme/*.ts
// y llegan como variables CSS desde el ThemeProvider. Las listas de nombres de token
// deben coincidir con las de src/shared/theme/*.ts.
const colorNames = [
  'accent-50',
  'accent-200',
  'accent-400',
  'accent-600',
  'accent-800',
  'bg',
  'surface',
  'surface-2',
  'ink',
  'ink-soft',
  'ink-faint',
  'border',
  'success',
  'warning',
  'danger',
  'primary',
  'primary-ink',
  'link',
  'focus',
  'sel-bg',
];
// Variable de color completa (puede ser transparente), sin soporte de opacidad en la clase.
const plainColorNames = ['sel-border'];
const spaceNames = ['xs', 'sm', 'md', 'lg', 'xl', 'touch'];
const radiusNames = [
  'sm',
  'md',
  'lg',
  'full',
  'field',
  'button',
  'card',
  'sheet',
  'sheetBottom',
  'pill',
];
const textNames = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl'];
const fontNames = ['sans', 'sans-medium', 'sans-semibold', 'sans-bold'];

function toVariableMap(prefix, names) {
  return Object.fromEntries(names.map((name) => [name, `var(--${prefix}-${name})`]));
}

// Los colores usan canales RGB para admitir opacidad en clases (bg-danger/10).
function toColorMap(names, plainNames) {
  const withAlpha = Object.fromEntries(
    names.map((name) => [name, `rgb(var(--color-${name}) / <alpha-value>)`]),
  );
  return { ...withAlpha, ...toVariableMap('color', plainNames) };
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: toColorMap(colorNames, plainColorNames),
      spacing: toVariableMap('space', spaceNames),
      borderRadius: toVariableMap('radius', radiusNames),
      fontSize: toVariableMap('text', textNames),
      fontFamily: toVariableMap('font', fontNames),
    },
  },
  plugins: [],
};
