import { colorsByScheme, type ColorScheme } from './colors';
import { radius, space } from './layout';
import { fontFamily, fontSize } from './typography';

type VariableValues = Record<string, string | number>;

// El prefijo de cada grupo debe coincidir con el de tailwind.config.js.
function toVariables(prefix: string, values: VariableValues): VariableValues {
  const entries = Object.entries(values).map(([name, value]) => [`--${prefix}-${name}`, value]);
  return Object.fromEntries(entries);
}

const fixedVariables: VariableValues = {
  ...toVariables('space', space),
  ...toVariables('radius', radius),
  ...toVariables('text', fontSize),
  ...toVariables('font', fontFamily),
};

export function getThemeVariables(scheme: ColorScheme): VariableValues {
  return { ...toVariables('color', colorsByScheme[scheme]), ...fixedVariables };
}
