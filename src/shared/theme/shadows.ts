import type { ViewStyle } from 'react-native';
import { Platform } from 'react-native';

import { colorsByScheme, SHADOW_BLACK, type ColorScheme } from './colors';
import { useScheme } from './use-scheme';

export type ElevationName = 'e1' | 'e2' | 'tab' | 'button';

type ElevationSpec = {
  color: string;
  offsetY: number;
  radius: number;
  opacity: number;
  androidElevation: number;
};

function toStyle(spec: ElevationSpec): ViewStyle {
  if (Platform.OS === 'ios') {
    return {
      shadowColor: spec.color,
      shadowOffset: { width: 0, height: spec.offsetY },
      shadowRadius: spec.radius,
      shadowOpacity: spec.opacity,
    };
  }
  return { elevation: spec.androidElevation };
}

const tint = colorsByScheme.light['accent-800'];

const specsByScheme: Record<ColorScheme, Record<ElevationName, ElevationSpec>> = {
  light: {
    e1: { color: tint, offsetY: 6, radius: 18, opacity: 0.08, androidElevation: 2 },
    e2: { color: tint, offsetY: 14, radius: 34, opacity: 0.14, androidElevation: 6 },
    tab: { color: tint, offsetY: 12, radius: 32, opacity: 0.18, androidElevation: 10 },
    button: { color: tint, offsetY: 8, radius: 20, opacity: 0.3, androidElevation: 4 },
  },
  dark: {
    // En oscuro las tarjetas se separan con el borde, no con sombra.
    e1: { color: SHADOW_BLACK, offsetY: 0, radius: 0, opacity: 0, androidElevation: 0 },
    e2: { color: SHADOW_BLACK, offsetY: 16, radius: 36, opacity: 0.45, androidElevation: 8 },
    tab: { color: SHADOW_BLACK, offsetY: 14, radius: 36, opacity: 0.55, androidElevation: 12 },
    button: { color: SHADOW_BLACK, offsetY: 8, radius: 20, opacity: 0.4, androidElevation: 4 },
  },
};

export function getElevations(scheme: ColorScheme): Record<ElevationName, ViewStyle> {
  const specs = specsByScheme[scheme];
  return {
    e1: toStyle(specs.e1),
    e2: toStyle(specs.e2),
    tab: toStyle(specs.tab),
    button: toStyle(specs.button),
  };
}

export function useElevations(): Record<ElevationName, ViewStyle> {
  return getElevations(useScheme());
}
