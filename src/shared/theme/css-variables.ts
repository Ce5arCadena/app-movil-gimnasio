import { colorsByScheme, roleColorsByScheme, type ColorScheme } from './colors';
import { radius, space } from './layout';
import { fontFamily, fontSize } from './typography';

type VariableValues = Record<string, string | number>;

// El prefijo de cada grupo debe coincidir con el de tailwind.config.js.
function toVariables(prefix: string, values: VariableValues): VariableValues {
  const entries = Object.entries(values).map(([name, value]) => [`--${prefix}-${name}`, value]);
  return Object.fromEntries(entries);
}

// Los colores se publican como canales "R G B" (no como #hex) para que las clases admitan
// opacidad: tailwind.config.js los envuelve en rgb(var(--x) / <alpha-value>).
function hexToChannels(hex: string): string {
  const red = parseInt(hex.slice(1, 3), 16);
  const green = parseInt(hex.slice(3, 5), 16);
  const blue = parseInt(hex.slice(5, 7), 16);
  return `${red} ${green} ${blue}`;
}

function toColorChannels(colors: Record<string, string>): VariableValues {
  const entries = Object.entries(colors).map(([name, hex]) => [name, hexToChannels(hex)]);
  return toVariables('color', Object.fromEntries(entries));
}

const fixedVariables: VariableValues = {
  ...toVariables('space', space),
  ...toVariables('radius', radius),
  ...toVariables('text', fontSize),
  ...toVariables('font', fontFamily),
};

export function getThemeVariables(scheme: ColorScheme): VariableValues {
  const roles = roleColorsByScheme[scheme];
  return {
    ...toColorChannels(colorsByScheme[scheme]),
    ...toColorChannels({ 'sel-bg': roles.selBg }),
    // Puede ser transparente: va completo (sin canales), así que no admite sufijo de opacidad.
    ...toVariables('color', { 'sel-border': roles.selBorder }),
    ...fixedVariables,
  };
}
