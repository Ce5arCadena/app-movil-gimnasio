import type { ReactNode } from 'react';
import { View } from 'react-native';

export type CardProps = {
  children: ReactNode;
};

export function Card({ children }: CardProps) {
  return <View className="gap-sm rounded-lg border border-border bg-surface p-md">{children}</View>;
}
