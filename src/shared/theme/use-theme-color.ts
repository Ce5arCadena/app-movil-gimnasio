import { colorsByScheme, isColorRole, roleColorsByScheme, type ThemeColorName } from './colors';
import { useScheme } from './use-scheme';

// Para props que no aceptan clases (ActivityIndicator, íconos, texto). Acepta token o rol.
export function useThemeColor(name: ThemeColorName): string {
  const scheme = useScheme();
  if (isColorRole(name)) {
    return roleColorsByScheme[scheme][name];
  }
  return colorsByScheme[scheme][name];
}
