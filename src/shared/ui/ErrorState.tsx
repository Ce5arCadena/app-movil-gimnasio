import { View } from 'react-native';

import { Button } from './Button';
import { Text } from './Text';

export type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View accessibilityRole="alert" className="flex-1 items-center justify-center gap-md p-lg">
      <Text variant="body">{message}</Text>
      <Button label="Reintentar" onPress={onRetry} variant="secondary" />
    </View>
  );
}
