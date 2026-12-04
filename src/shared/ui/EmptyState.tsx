import type { ReactNode } from 'react';
import { View } from 'react-native';

import { IconTile } from './IconTile';
import type { IconName } from './icons';
import { STATE_TILE_SIZE, stateLayoutClass, type StateLayout } from './state-layout';
import { Text } from './Text';

export type EmptyStateProps = {
  message: string;
  title?: string;
  icon?: IconName;
  layout?: StateLayout;
  // Acción opcional, por ejemplo un Button.
  children?: ReactNode;
};

export function EmptyState({
  message,
  title,
  icon = 'empty',
  layout = 'screen',
  children,
}: EmptyStateProps) {
  return (
    <View className={stateLayoutClass[layout]}>
      <IconTile name={icon} tone="accent" size={STATE_TILE_SIZE} />
      {title ? (
        <Text role="sectionTitle" style={{ textAlign: 'center' }}>
          {title}
        </Text>
      ) : null}
      <Text role="bodySm" color="ink-soft" style={{ textAlign: 'center' }}>
        {message}
      </Text>
      {children}
    </View>
  );
}
