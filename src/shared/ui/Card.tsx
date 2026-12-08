import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useElevations, useScheme } from '../theme';

// 'content': bloques separados entre sí. 'rows': lista de filas que ponen su propio alto y separador.
type CardLayout = 'content' | 'rows';

const layoutClass: Record<CardLayout, string> = {
  content: 'gap-sm p-md',
  rows: 'px-md py-xs',
};

export type CardProps = {
  children: ReactNode;
  elevation?: 'e1' | 'e2';
  layout?: CardLayout;
};

export function Card({ children, elevation = 'e1', layout = 'content' }: CardProps) {
  const elevations = useElevations();
  // En oscuro la tarjeta se separa con el borde, no con la sombra.
  const borderClass = useScheme() === 'dark' ? 'border border-border' : '';

  return (
    <View
      className={`rounded-card bg-surface ${layoutClass[layout]} ${borderClass}`}
      style={elevations[elevation]}
    >
      {children}
    </View>
  );
}
