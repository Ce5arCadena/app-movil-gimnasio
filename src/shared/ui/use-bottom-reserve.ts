import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FAB_CLEARANCE, space, TAB_CLEARANCE, useScaledSize } from '../theme';

// 'tabs': deja sitio a la barra de pestañas; 'fab': también al botón flotante; 'none': sin barra.
export type ScreenBottom = 'tabs' | 'fab' | 'none' | number;

// Espacio que una pantalla deja abajo, ya con el área segura inferior sumada.
export function useBottomReserve(bottom: ScreenBottom): number {
  const scaled = useScaledSize();
  const { bottom: inset } = useSafeAreaInsets();

  if (typeof bottom === 'number') {
    return bottom + inset;
  }
  if (bottom === 'tabs') {
    return scaled(TAB_CLEARANCE) + inset;
  }
  if (bottom === 'fab') {
    return scaled(FAB_CLEARANCE) + inset;
  }
  return space.md + inset;
}
