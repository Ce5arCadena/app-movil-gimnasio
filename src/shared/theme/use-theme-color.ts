import { useColorScheme } from 'react-native';

import { colorsByScheme, type ColorToken } from './colors';

// Para props que no aceptan clases (ActivityIndicator, placeholderTextColor).
export function useThemeColor(token: ColorToken): string {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  return colorsByScheme[scheme][token];
}
