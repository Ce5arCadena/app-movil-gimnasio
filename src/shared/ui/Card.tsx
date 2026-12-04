import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useElevations, useScheme } from '../theme';

export type CardProps = {
  children: ReactNode;
  elevation?: 'e1' | 'e2';
};

export function Card({ children, elevation = 'e1' }: CardProps) {
  const elevations = useElevations();
  // En oscuro la tarjeta se separa con el borde, no con la sombra.
  const borderClass = useScheme() === 'dark' ? 'border border-border' : '';

  return (
    <View
      className={`gap-sm rounded-card bg-surface p-md ${borderClass}`}
      style={elevations[elevation]}
    >
      {children}
    </View>
  );
}
