import { useColorScheme } from 'react-native';

import type { ColorScheme } from './colors';

export function useScheme(): ColorScheme {
  return useColorScheme() === 'dark' ? 'dark' : 'light';
}
