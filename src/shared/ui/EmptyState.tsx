import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from './Text';

export type EmptyStateProps = {
  message: string;
  title?: string;
  // Acción opcional, por ejemplo un Button.
  children?: ReactNode;
};

export function EmptyState({ message, title, children }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center gap-md p-lg">
      {title ? <Text variant="heading">{title}</Text> : null}
      <Text variant="caption">{message}</Text>
      {children}
    </View>
  );
}
