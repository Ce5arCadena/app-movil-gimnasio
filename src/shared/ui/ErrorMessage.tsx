import { View } from 'react-native';

import { Text } from './Text';

export type ErrorMessageProps = {
  message: string;
};

// Texto de error que además se anuncia a los lectores de pantalla.
export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite">
      <Text variant="error">{message}</Text>
    </View>
  );
}
