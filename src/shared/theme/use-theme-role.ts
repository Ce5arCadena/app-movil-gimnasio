import { roleColorsByScheme, type ColorRole } from './colors';
import { useScheme } from './use-scheme';

// Para colores derivados que no son un token de la paleta (gráficas, selección, velo).
export function useThemeRole(role: ColorRole): string {
  return roleColorsByScheme[useScheme()][role];
}
