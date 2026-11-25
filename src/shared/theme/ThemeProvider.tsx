import type { ReactNode } from 'react';
import { useColorScheme, View } from 'react-native';
import { vars } from 'nativewind';

import { getThemeVariables } from './css-variables';

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const scheme = systemScheme === 'dark' ? 'dark' : 'light';

  return (
    <View style={vars(getThemeVariables(scheme))} className="flex-1">
      {children}
    </View>
  );
}
